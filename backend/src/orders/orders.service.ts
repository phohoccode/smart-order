import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  OrderItemStatus,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Prisma,
  ProductStatus,
  UserRole,
} from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { MailService } from '../mail/mail.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { PromotionsService } from '../promotions/promotions.service';
import { SettingsService } from '../settings/settings.service';
import { CancelOrderItemDto } from './dto/cancel-order-item.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersGateway } from './orders.gateway';
import { recalculateOrderTotals } from './order-pricing';
import { claimPromotionUsage } from './order-promotion';

const orderInclude = {
  customer: { select: { id: true, name: true, email: true, phone: true } },
  staff: { select: { id: true, name: true, email: true, phone: true } },
  items: { include: { product: { include: { images: true } } } },
  histories: { orderBy: { createdAt: 'asc' as const } },
  payments: true,
} satisfies Prisma.OrderInclude;

const orderDetailInclude = {
  ...orderInclude,
  reviews: {
    select: {
      id: true,
      productId: true,
      rating: true,
      comment: true,
      createdAt: true,
    },
  },
} satisfies Prisma.OrderInclude;

type PaginationQuery = {
  limit?: number | string;
  page?: number | string;
};

type OrderListQuery = PaginationQuery & {
  search?: string;
  status?: OrderStatus;
};

const allowedOrderStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [
    OrderStatus.PREPARING,
    OrderStatus.READY,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.PREPARING]: [
    OrderStatus.READY,
    OrderStatus.DELIVERING,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.READY]: [
    OrderStatus.DELIVERING,
    OrderStatus.COMPLETED,
    OrderStatus.CANCELLED,
  ],
  [OrderStatus.DELIVERING]: [OrderStatus.COMPLETED, OrderStatus.CANCELLED],
  [OrderStatus.COMPLETED]: [],
  [OrderStatus.CANCELLED]: [],
};

function formatOrderCode(orderCode: string) {
  return orderCode.startsWith('#') ? orderCode : `#${orderCode}`;
}

function getOrderStatusLabel(status: OrderStatus) {
  switch (status) {
    case OrderStatus.PENDING:
      return 'Đang chờ xử lý';
    case OrderStatus.CONFIRMED:
      return 'Đã xác nhận';
    case OrderStatus.PREPARING:
      return 'Đang chuẩn bị món';
    case OrderStatus.READY:
      return 'Đã sẵn sàng';
    case OrderStatus.DELIVERING:
      return 'Đang giao hàng';
    case OrderStatus.COMPLETED:
      return 'Hoàn thành';
    case OrderStatus.CANCELLED:
      return 'Đã hủy';
    default:
      return 'Không xác định';
  }
}

function buildCustomerOrderStatusMessage(
  orderCode: string,
  status: OrderStatus,
) {
  const code = formatOrderCode(orderCode);

  switch (status) {
    case OrderStatus.PENDING:
      return `Đơn hàng ${code} đang chờ xác nhận.`;
    case OrderStatus.CONFIRMED:
      return `Đơn hàng ${code} đã được xác nhận.`;
    case OrderStatus.PREPARING:
      return `Nhà bếp đang chuẩn bị món cho đơn hàng ${code}.`;
    case OrderStatus.READY:
      return `Đơn hàng ${code} đã sẵn sàng.`;
    case OrderStatus.DELIVERING:
      return `Đơn hàng ${code} đang được giao đến bạn.`;
    case OrderStatus.COMPLETED:
      return `Đơn hàng ${code} đã hoàn thành. Cảm ơn bạn đã sử dụng SmartOrder.`;
    case OrderStatus.CANCELLED:
      return `Đơn hàng ${code} đã bị hủy.`;
    default:
      return `Đơn hàng ${code} đã được cập nhật.`;
  }
}

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly promotionsService: PromotionsService,
    private readonly mail: MailService,
    private readonly auditLogs: AuditLogsService,
    private readonly settingsService: SettingsService,
    private readonly notificationsService: NotificationsService,
    private readonly ordersGateway: OrdersGateway,
  ) {}

  async create(
    customerId: string,
    dto: CreateOrderDto,
    idempotencyKey: string,
  ) {
    const idempotentOrder = await this.findByIdempotencyKey(
      customerId,
      idempotencyKey,
    );
    if (idempotentOrder) {
      return this.findMyOne(customerId, idempotentOrder.id);
    }

    const settings = await this.settingsService.findAll();
    if (settings.storeStatus !== 'OPEN') {
      throw new BadRequestException('Cửa hàng hiện đang tạm ngừng nhận đơn.');
    }
    if (!settings.onlineOrderingEnabled) {
      throw new BadRequestException(
        'Hệ thống hiện đang tạm ngừng nhận đơn online.',
      );
    }
    if (!settings.deliveryEnabled) {
      throw new BadRequestException('Cửa hàng hiện đang tạm tắt giao hàng.');
    }
    const paymentMethod = dto.paymentMethod ?? PaymentMethod.CASH;
    if (paymentMethod === PaymentMethod.CASH && !settings.cashPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức thanh toán tiền mặt hiện đang tạm tắt.',
      );
    }
    if (paymentMethod === PaymentMethod.QR && !settings.qrPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức thanh toán QR hiện đang tạm tắt.',
      );
    }
    if (
      paymentMethod === PaymentMethod.QR &&
      (!settings.manualQrBankCode?.trim() ||
        !settings.manualQrAccountNumber?.trim())
    ) {
      throw new BadRequestException(
        'Chưa cấu hình đủ thông tin ngân hàng cho chuyển khoản QR thủ công.',
      );
    }
    if (
      paymentMethod === PaymentMethod.PAYOS &&
      !settings.payosPaymentEnabled
    ) {
      throw new BadRequestException('PayOS hiện đang tạm tắt.');
    }

    const [customer, address, cart] = await Promise.all([
      this.prisma.user.findFirst({
        where: { id: customerId, role: UserRole.CUSTOMER, deletedAt: null },
      }),
      this.prisma.customerAddress.findFirst({
        where: { id: dto.deliveryAddressId, customerId, deletedAt: null },
        include: { deliveryZone: true },
      }),
      this.prisma.cart.findFirst({
        where: { customerId },
        include: { items: { include: { product: true } } },
      }),
    ]);

    if (!customer) throw new NotFoundException('Customer not found.');
    if (!address) throw new NotFoundException('Address not found.');
    if (
      !address.deliveryZone ||
      !address.deliveryZone.isActive ||
      address.deliveryZone.deletedAt
    ) {
      throw new BadRequestException(
        'Địa chỉ này không còn thuộc khu vực giao hàng đang hỗ trợ. Vui lòng cập nhật địa chỉ hoặc chọn địa chỉ khác.',
      );
    }
    if (!cart?.items.length) throw new BadRequestException('Cart is empty.');

    for (const item of cart.items) {
      if (
        item.product.deletedAt ||
        item.product.status !== ProductStatus.ACTIVE
      ) {
        throw new BadRequestException(`${item.product.name} is not available.`);
      }
      if (item.quantity > item.product.stock) {
        throw new BadRequestException(`${item.product.name} exceeds stock.`);
      }
    }

    const subtotal = cart.items.reduce(
      (total, item) => total + Number(item.product.price) * item.quantity,
      0,
    );
    if (subtotal < settings.minimumOrderValue) {
      throw new BadRequestException(
        `Giá trị đơn hàng tối thiểu là ${settings.minimumOrderValue.toLocaleString('vi-VN')} VND.`,
      );
    }
    const configuredDeliveryFee =
      address.deliveryZone.deliveryFee === null
        ? settings.defaultDeliveryFee
        : Number(address.deliveryZone.deliveryFee);
    const deliveryFee =
      settings.freeDeliveryThreshold > 0 &&
      subtotal >= settings.freeDeliveryThreshold
        ? 0
        : configuredDeliveryFee;
    const baseTotal = subtotal + deliveryFee;
    const promotionResult = dto.promotionCode
      ? await this.promotionsService.validatePromotion(
          dto.promotionCode,
          baseTotal,
          customer.isVip,
        )
      : null;
    const discountAmount = promotionResult?.discountAmount ?? 0;
    const total = Math.max(0, baseTotal - discountAmount);
    const orderCode = await this.generateOrderCode();

    let transactionResult: {
      created: { id: string };
      notifications: Array<{
        id: string;
        userId: string | null;
        role: UserRole | null;
        title: string;
        message: string;
        type: string;
        linkUrl: string | null;
        readAt: Date | null;
        createdAt: Date;
      }>;
    };

    try {
      transactionResult = await this.prisma.$transaction(async (tx) => {
        const consumedCartItems = await tx.cartItem.deleteMany({
          where: {
            cartId: cart.id,
            OR: cart.items.map((item) => ({
              id: item.id,
              productId: item.productId,
              quantity: item.quantity,
            })),
          },
        });
        if (consumedCartItems.count !== cart.items.length) {
          throw new ConflictException(
            'Giỏ hàng đã thay đổi hoặc đã được dùng để tạo đơn khác.',
          );
        }

        const created = await tx.order.create({
          data: {
            orderCode,
            checkoutIdempotencyKey: idempotencyKey,
            customerId,
            deliveryAddressId: address.id,
            customerName: customer.name,
            customerPhone: customer.phone,
            receiverName: address.receiverName,
            receiverPhone: address.phone,
            deliveryAddressText: address.addressLine,
            deliveryZoneName: address.deliveryZone.name,
            note: dto.note,
            paymentMethod,
            paymentStatus: PaymentStatus.UNPAID,
            subtotalAmount: subtotal,
            discountAmount,
            baseDeliveryFee: configuredDeliveryFee,
            freeDeliveryThreshold: settings.freeDeliveryThreshold,
            deliveryFee,
            totalAmount: total,
            promotionCode: promotionResult?.promotion.code,
            promotionDiscountType:
              promotionResult?.promotion.discountType ?? null,
            promotionDiscountValue:
              promotionResult?.promotion.discountValue ?? null,
            promotionMinOrderValue:
              promotionResult?.promotion.minOrderValue ?? null,
            items: {
              create: cart.items.map((item) => ({
                productId: item.productId,
                productName: item.product.name,
                price: item.product.price,
                quantity: item.quantity,
              })),
            },
            histories: {
              create: {
                actorId: customerId,
                action: 'ORDER_CREATED',
                newStatus: OrderStatus.PENDING,
                note: dto.note,
              },
            },
          },
        });

        if (promotionResult) {
          await claimPromotionUsage(tx, promotionResult.promotion);
          await tx.promotionUsage.create({
            data: {
              promotionId: promotionResult.promotion.id,
              orderId: created.id,
              customerId,
              discountAmount,
            },
          });
        }

        const customerNotification = {
          userId: customerId,
          title: 'Đã tạo đơn hàng',
          message: `Đơn hàng ${orderCode} đã được tạo thành công.`,
          type: 'ORDER',
          linkUrl: `/orders/${created.id}`,
        };
        const staffNotification = {
          role: UserRole.STAFF,
          title: 'Có đơn hàng mới',
          message: `Đơn hàng ${orderCode} cần được xử lý.`,
          type: 'ORDER',
          linkUrl: `/staff/orders/${created.id}`,
        };

        const notifications = await Promise.all([
          this.notificationsService.createRecord(tx, customerNotification),
          this.notificationsService.createRecord(tx, staffNotification),
        ]);

        for (const item of cart.items) {
          const updated = await tx.product.updateMany({
            where: {
              id: item.productId,
              deletedAt: null,
              price: item.product.price,
              status: ProductStatus.ACTIVE,
              stock: { gte: item.quantity },
            },
            data: { stock: { decrement: item.quantity } },
          });
          if (updated.count !== 1) {
            throw new BadRequestException(
              `${item.product.name} is no longer available in the requested quantity.`,
            );
          }
        }

        await tx.customerProfile.upsert({
          where: { userId: customerId },
          create: { userId: customerId },
          update: {},
        });

        return { created, notifications };
      });
    } catch (error) {
      if (this.isIdempotencyConstraintError(error)) {
        const existingOrder = await this.findByIdempotencyKey(
          customerId,
          idempotencyKey,
        );
        if (existingOrder) {
          return this.findMyOne(customerId, existingOrder.id);
        }
      }
      throw error;
    }

    const { created: order, notifications } = transactionResult;

    for (const notification of notifications) {
      this.notificationsService.emitCreated(notification);
    }
    const createdOrder = await this.findMyOne(customerId, order.id);
    await this.mail.sendOrderCreated(
      customer.email,
      createdOrder.orderCode,
      Number(createdOrder.totalAmount),
    );
    this.ordersGateway.emitCreated(createdOrder);
    return createdOrder;
  }

  async findMy(customerId: string, query?: PaginationQuery) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });
    const where = { customerId };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.order.findMany({
        where,
        include: orderInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      items,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findMyOne(customerId: string, id: string) {
    const order = await this.prisma.order.findFirst({
      where: { id, customerId },
      include: orderDetailInclude,
    });
    if (!order) throw new NotFoundException('Order not found.');
    return order;
  }

  async findAll(query?: OrderListQuery) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });
    const search = query?.search?.trim();
    const where: Prisma.OrderWhereInput = {
      status: query?.status || undefined,
      OR: search
        ? [
            { orderCode: { contains: search } },
            { customerName: { contains: search } },
            { customerPhone: { contains: search } },
            { receiverName: { contains: search } },
            { receiverPhone: { contains: search } },
          ]
        : undefined,
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.order.findMany({
        where,
        include: orderInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.order.count({ where }),
    ]);

    return {
      items,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findFirst({
      where: { id },
      include: orderDetailInclude,
    });
    if (!order) throw new NotFoundException('Order not found.');
    return order;
  }

  async updateStatus(id: string, actorId: string, dto: UpdateOrderStatusDto) {
    const order = await this.findOne(id);
    if (order.status === dto.status) {
      return order;
    }

    if (!allowedOrderStatusTransitions[order.status].includes(dto.status)) {
      throw new BadRequestException(
        `Không thể chuyển đơn hàng từ ${getOrderStatusLabel(order.status)} sang ${getOrderStatusLabel(dto.status)}.`,
      );
    }

    await this.prisma.order.update({
      where: { id },
      data: {
        status: dto.status,
        histories: {
          create: {
            actorId,
            action: 'STATUS_UPDATED',
            oldStatus: order.status,
            newStatus: dto.status,
            note: dto.note,
          },
        },
      },
    });

    const updatedOrder = await this.findOne(id);
    if (updatedOrder.customerId) {
      await this.notificationsService.create({
        userId: updatedOrder.customerId,
        title: 'Cập nhật đơn hàng',
        message: buildCustomerOrderStatusMessage(
          updatedOrder.orderCode,
          dto.status,
        ),
        type: 'ORDER',
        linkUrl: `/orders/${updatedOrder.id}`,
      });
    }
    if (dto.status === OrderStatus.COMPLETED) {
      await this.mail.sendOrderCompleted(
        updatedOrder.customer?.email,
        updatedOrder.orderCode,
      );
    }
    this.ordersGateway.emitUpdated(updatedOrder);
    return updatedOrder;
  }

  async cancel(
    id: string,
    actorId: string,
    dto: CancelOrderDto,
    customerId?: string,
  ) {
    if (customerId) {
      const settings = await this.settingsService.findAll();
      if (!settings.customerCancelPendingEnabled) {
        throw new BadRequestException(
          'Cửa hàng hiện không cho phép khách hàng tự huỷ đơn.',
        );
      }
    }
    const order = customerId
      ? await this.findMyOne(customerId, id)
      : await this.findOne(id);
    if (order.paymentStatus === PaymentStatus.PAID) {
      throw new ConflictException(
        'Đơn hàng đã thanh toán cần được xử lý qua quy trình hoàn tiền.',
      );
    }
    if (order.status === OrderStatus.CANCELLED) {
      return order;
    }
    if (
      order.status !== OrderStatus.PENDING &&
      order.status !== OrderStatus.CONFIRMED
    ) {
      throw new BadRequestException(
        'Order cannot be cancelled at this status.',
      );
    }

    const cancelled = await this.prisma.$transaction(async (tx) => {
      const transition = await tx.order.updateMany({
        where: {
          id,
          paymentStatus: { not: PaymentStatus.PAID },
          status: order.status,
        },
        data: { status: OrderStatus.CANCELLED, cancelledAt: new Date() },
      });
      if (transition.count !== 1) return false;

      await tx.orderHistory.create({
        data: {
          orderId: id,
          actorId,
          action: 'ORDER_CANCELLED',
          oldStatus: order.status,
          newStatus: OrderStatus.CANCELLED,
          note: dto.reason,
        },
      });

      for (const item of order.items.filter(
        (orderItem) => orderItem.status === OrderItemStatus.ACTIVE,
      )) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }

      await this.releasePromotionUsage(tx, id);
      return true;
    });

    if (!cancelled) {
      const currentOrder = customerId
        ? await this.findMyOne(customerId, id)
        : await this.findOne(id);
      if (currentOrder.status === OrderStatus.CANCELLED) return currentOrder;
      if (currentOrder.paymentStatus === PaymentStatus.PAID) {
        throw new ConflictException(
          'Đơn hàng đã thanh toán cần được xử lý qua quy trình hoàn tiền.',
        );
      }
      throw new ConflictException(
        'Đơn hàng đã thay đổi trạng thái. Vui lòng tải lại dữ liệu.',
      );
    }

    const cancelledOrder = customerId
      ? await this.findMyOne(customerId, id)
      : await this.findOne(id);
    if (cancelledOrder.customerId) {
      await this.notificationsService.create({
        userId: cancelledOrder.customerId,
        title: 'Đơn hàng đã bị hủy',
        message: `Đơn hàng ${cancelledOrder.orderCode} đã bị hủy.`,
        type: 'ORDER',
        linkUrl: `/orders/${cancelledOrder.id}`,
      });
    }
    await this.mail.sendOrderCancelled(
      cancelledOrder.customer?.email,
      cancelledOrder.orderCode,
    );
    this.ordersGateway.emitUpdated(cancelledOrder);
    return cancelledOrder;
  }

  async cancelItem(
    orderId: string,
    itemId: string,
    actorId: string,
    dto: CancelOrderItemDto,
  ) {
    const order = await this.findOne(orderId);
    if (order.paymentStatus === PaymentStatus.PAID) {
      throw new ConflictException(
        'Không thể huỷ món của đơn đã thanh toán khi chưa có quy trình hoàn tiền một phần.',
      );
    }
    if (
      order.status === OrderStatus.CANCELLED ||
      order.status === OrderStatus.COMPLETED
    ) {
      throw new BadRequestException('Cannot cancel item in this order status.');
    }

    const item = order.items.find((orderItem) => orderItem.id === itemId);
    if (!item) throw new NotFoundException('Order item not found.');
    if (item.status === OrderItemStatus.CANCELLED) return order;

    const remainingItems = order.items.filter(
      (orderItem) =>
        orderItem.id !== itemId && orderItem.status === OrderItemStatus.ACTIVE,
    );
    if (!remainingItems.length) {
      throw new ConflictException(
        'Không thể huỷ món cuối cùng. Vui lòng huỷ toàn bộ đơn hàng.',
      );
    }
    if (
      Number(order.discountAmount) > 0 &&
      (!order.promotionDiscountType || order.promotionDiscountValue === null)
    ) {
      throw new ConflictException(
        'Đơn hàng cũ chưa có snapshot khuyến mãi nên không thể tính lại an toàn.',
      );
    }

    const totals = recalculateOrderTotals({
      activeItems: remainingItems.map((orderItem) => ({
        price: Number(orderItem.price),
        quantity: orderItem.quantity,
      })),
      baseDeliveryFee: Number(order.baseDeliveryFee),
      freeDeliveryThreshold: Number(order.freeDeliveryThreshold),
      promotion:
        order.promotionDiscountType && order.promotionDiscountValue !== null
          ? {
              discountType: order.promotionDiscountType,
              discountValue: Number(order.promotionDiscountValue),
              minOrderValue:
                order.promotionMinOrderValue === null
                  ? null
                  : Number(order.promotionMinOrderValue),
            }
          : null,
    });

    try {
      await this.prisma.$transaction(async (tx) => {
        const orderTransition = await tx.order.updateMany({
          where: {
            id: order.id,
            updatedAt: order.updatedAt,
            paymentStatus: { not: PaymentStatus.PAID },
            status: order.status,
          },
          data: totals,
        });
        if (orderTransition.count !== 1) {
          throw new ConflictException(
            'Đơn hàng đã thay đổi. Vui lòng tải lại dữ liệu.',
          );
        }

        const itemTransition = await tx.orderItem.updateMany({
          where: { id: item.id, status: OrderItemStatus.ACTIVE },
          data: {
            status: OrderItemStatus.CANCELLED,
            cancelledAt: new Date(),
            cancelReason: dto.reason,
          },
        });
        if (itemTransition.count !== 1) {
          throw new ConflictException('Món đã được huỷ trước đó.');
        }

        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
        await tx.orderHistory.create({
          data: {
            orderId: order.id,
            actorId,
            action: 'ORDER_ITEM_CANCELLED',
            note: dto.reason,
          },
        });

        if (Number(order.discountAmount) > 0 && totals.discountAmount === 0) {
          await this.releasePromotionUsage(tx, order.id);
        }
      });
    } catch (error) {
      if (error instanceof ConflictException) {
        const currentOrder = await this.findOne(orderId);
        const currentItem = currentOrder.items.find(
          (orderItem) => orderItem.id === itemId,
        );
        if (currentItem?.status === OrderItemStatus.CANCELLED) {
          return currentOrder;
        }
      }
      throw error;
    }

    await this.auditLogs.record({
      actorId,
      action: 'ORDER_ITEM_CANCELLED',
      entity: 'OrderItem',
      entityId: item.id,
      oldValue: {
        orderId: order.id,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        status: item.status,
      },
      newValue: {
        orderId: order.id,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        status: OrderItemStatus.CANCELLED,
        reason: dto.reason,
      },
    });

    const updatedOrder = await this.findOne(orderId);
    this.ordersGateway.emitUpdated(updatedOrder);
    return updatedOrder;
  }

  private async releasePromotionUsage(
    tx: Prisma.TransactionClient,
    orderId: string,
  ) {
    const usages = await tx.promotionUsage.findMany({
      where: { orderId },
      select: { promotionId: true },
    });

    for (const usage of usages) {
      await tx.promotion.updateMany({
        where: { id: usage.promotionId, usedCount: { gt: 0 } },
        data: { usedCount: { decrement: 1 } },
      });
    }
    if (usages.length) {
      await tx.promotionUsage.deleteMany({ where: { orderId } });
    }
  }

  private async generateOrderCode() {
    const today = new Date();
    const stamp = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;
    const count = await this.prisma.order.count({
      where: {
        createdAt: {
          gte: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
        },
      },
    });
    const entropy = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `SO-${stamp}-${String(count + 1).padStart(4, '0')}-${entropy}`;
  }

  private findByIdempotencyKey(
    customerId: string,
    checkoutIdempotencyKey: string,
  ) {
    return this.prisma.order.findUnique({
      where: {
        customerId_checkoutIdempotencyKey: {
          customerId,
          checkoutIdempotencyKey,
        },
      },
      select: { id: true },
    });
  }

  private isIdempotencyConstraintError(error: unknown) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return false;
    if (error.code !== 'P2002') return false;

    const target = error.meta?.target;
    return Array.isArray(target)
      ? target.includes('checkoutIdempotencyKey')
      : typeof target === 'string' && target.includes('checkoutIdempotencyKey');
  }
}
