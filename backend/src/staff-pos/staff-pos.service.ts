import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import {
  OrderStatus,
  OrderType,
  PaymentMethod,
  PaymentStatus,
  Prisma,
  ProductStatus,
} from '@prisma/client';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import type { AuthUser } from '../common/types/auth-user';
import { OrdersGateway } from '../orders/orders.gateway';
import { PaymentsService } from '../payments/payments.service';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';

const POS_PRODUCT_INCLUDE = {
  category: true,
  images: { orderBy: { sortOrder: 'asc' as const }, take: 1 },
} satisfies Prisma.ProductInclude;

const POS_ERROR_CODE = {
  DUPLICATE_PRODUCT: 'POS_DUPLICATE_PRODUCT',
  PRODUCT_UNAVAILABLE: 'POS_PRODUCT_UNAVAILABLE',
  STOCK_CHANGED: 'POS_STOCK_CHANGED',
} as const;

@Injectable()
export class StaffPosService {
  private readonly logger = new Logger(StaffPosService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly settingsService: SettingsService,
    private readonly paymentsService: PaymentsService,
    private readonly ordersGateway: OrdersGateway,
  ) {}

  async findProducts(query: {
    categoryId?: string;
    limit?: number | string;
    page?: number | string;
    search?: string;
  }) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 12,
      maxLimit: 50,
    });
    const search = query.search?.trim();
    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      status: ProductStatus.ACTIVE,
      category: { isActive: true, deletedAt: null },
      categoryId: query.categoryId || undefined,
      OR: search
        ? [
            { name: { contains: search } },
            { slug: { contains: search } },
            { description: { contains: search } },
          ]
        : undefined,
    };

    const [categories, products, total] = await this.prisma.$transaction([
      this.prisma.category.findMany({
        where: { isActive: true, deletedAt: null },
        orderBy: { name: 'asc' },
      }),
      this.prisma.product.findMany({
        where,
        include: POS_PRODUCT_INCLUDE,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      categories,
      products: {
        items: products,
        meta: buildPaginationMeta({ page, limit }, total),
      },
    };
  }

  findProductAvailability(productIds: string[]) {
    return this.prisma.product.findMany({
      where: {
        id: { in: [...new Set(productIds)] },
        deletedAt: null,
        status: ProductStatus.ACTIVE,
        category: { isActive: true, deletedAt: null },
      },
      include: POS_PRODUCT_INCLUDE,
    });
  }

  async createOrder(user: AuthUser, dto: CreatePosOrderDto) {
    const staffId = user.id;
    if (!dto.items.length) throw new BadRequestException('Giỏ hàng POS trống.');
    if (dto.orderType === OrderType.DELIVERY)
      throw new BadRequestException(
        'POS chỉ hỗ trợ đơn dùng tại chỗ hoặc mang đi.',
      );
    const settings = await this.settingsService.findAll();
    if (
      dto.paymentMethod === PaymentMethod.CASH &&
      !settings.cashPaymentEnabled
    ) {
      throw new BadRequestException(
        'Phương thức thanh toán tiền mặt hiện đang tạm tắt.',
      );
    }
    if (dto.paymentMethod === PaymentMethod.QR && !settings.qrPaymentEnabled) {
      throw new BadRequestException(
        'Phương thức thanh toán QR hiện đang tạm tắt.',
      );
    }
    if (
      dto.paymentMethod === PaymentMethod.QR &&
      (!settings.manualQrBankCode?.trim() ||
        !settings.manualQrAccountNumber?.trim())
    ) {
      throw new BadRequestException(
        'Chưa cấu hình đủ thông tin ngân hàng cho chuyển khoản QR thủ công.',
      );
    }
    if (
      dto.paymentMethod === PaymentMethod.PAYOS &&
      !settings.payosPaymentEnabled
    ) {
      throw new BadRequestException('PayOS hiện đang tạm tắt.');
    }

    const productIds = dto.items.map((item) => item.productId);
    if (new Set(productIds).size !== productIds.length) {
      throw new BadRequestException({
        errorCode: POS_ERROR_CODE.DUPLICATE_PRODUCT,
        message: 'Mỗi sản phẩm chỉ được xuất hiện một lần trong giỏ POS.',
      });
    }
    const products = await this.prisma.product.findMany({
      where: {
        id: { in: productIds },
        deletedAt: null,
        status: ProductStatus.ACTIVE,
      },
    });
    const productById = new Map(
      products.map((product) => [product.id, product]),
    );

    for (const item of dto.items) {
      const product = productById.get(item.productId);
      if (!product)
        throw new BadRequestException({
          errorCode: POS_ERROR_CODE.PRODUCT_UNAVAILABLE,
          message: 'Một hoặc nhiều sản phẩm không còn khả dụng.',
        });
      if (item.quantity > product.stock)
        throw new BadRequestException({
          errorCode: POS_ERROR_CODE.STOCK_CHANGED,
          message: `${product.name} vượt quá tồn kho hiện tại.`,
        });
    }

    const subtotal = dto.items.reduce((total, item) => {
      const product = productById.get(item.productId)!;
      return total + Number(product.price) * item.quantity;
    }, 0);
    const orderCode = await this.generateOrderCode();
    const orderType = dto.orderType ?? OrderType.DINE_IN;
    const paymentStatus =
      dto.paymentMethod === PaymentMethod.CASH
        ? PaymentStatus.PAID
        : PaymentStatus.UNPAID;

    if (
      dto.paymentMethod === PaymentMethod.CASH &&
      (dto.cashReceived ?? 0) < subtotal
    ) {
      throw new BadRequestException('Tiền khách đưa nhỏ hơn tổng đơn hàng.');
    }

    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderCode,
          orderType,
          staffId,
          customerName: dto.customerName,
          customerPhone: dto.customerPhone,
          note: dto.note,
          paymentMethod: dto.paymentMethod,
          paymentStatus,
          subtotalAmount: subtotal,
          deliveryFee: 0,
          totalAmount: subtotal,
          cashReceived:
            dto.paymentMethod === PaymentMethod.CASH
              ? dto.cashReceived
              : undefined,
          changeAmount:
            dto.paymentMethod === PaymentMethod.CASH
              ? (dto.cashReceived ?? 0) - subtotal
              : undefined,
          items: {
            create: dto.items.map((item) => {
              const product = productById.get(item.productId)!;
              return {
                productId: product.id,
                productName: product.name,
                price: product.price,
                quantity: item.quantity,
              };
            }),
          },
          histories: {
            create: {
              actorId: staffId,
              action: 'POS_ORDER_CREATED',
              newStatus: OrderStatus.PENDING,
              note: dto.note,
            },
          },
        },
      });

      for (const item of dto.items) {
        const updated = await tx.product.updateMany({
          where: {
            id: item.productId,
            deletedAt: null,
            status: ProductStatus.ACTIVE,
            stock: { gte: item.quantity },
          },
          data: { stock: { decrement: item.quantity } },
        });
        if (updated.count !== 1) {
          const product = productById.get(item.productId);
          throw new BadRequestException({
            errorCode: POS_ERROR_CODE.STOCK_CHANGED,
            message: `${product?.name ?? 'Sản phẩm'} không còn đủ số lượng yêu cầu.`,
          });
        }
      }

      if (dto.paymentMethod === PaymentMethod.CASH) {
        await tx.payment.create({
          data: {
            orderId: created.id,
            provider: 'CASH',
            method: PaymentMethod.CASH,
            status: PaymentStatus.PAID,
            amount: subtotal,
            paidAt: new Date(),
            logs: {
              create: {
                eventType: 'POS_CASH_PAID',
                payload: {
                  cashReceived: dto.cashReceived,
                  changeAmount: (dto.cashReceived ?? 0) - subtotal,
                },
              },
            },
          },
        });
      }

      return created;
    });

    if (
      dto.paymentMethod === PaymentMethod.QR ||
      dto.paymentMethod === PaymentMethod.PAYOS
    ) {
      try {
        if (dto.paymentMethod === PaymentMethod.QR) {
          await this.paymentsService.createManualQrPayment(user, order.id);
        } else {
          await this.paymentsService.createPayosPayment(user, order.id);
        }
      } catch (error) {
        await this.markPaymentSetupFailed(order.id, staffId);
        this.logger.error(
          `Payment setup failed for committed POS order ${order.id}: ${
            error instanceof Error ? error.message : 'Unknown provider error'
          }`,
        );
      }
    }

    const createdOrder = await this.prisma.order.findUniqueOrThrow({
      where: { id: order.id },
      include: { items: true, payments: true, histories: true },
    });

    const paidPayment = createdOrder.payments.find(
      (payment) => payment.status === PaymentStatus.PAID,
    );
    if (paidPayment) {
      this.paymentsService.emitPaymentRealtime(paidPayment);
    }
    this.ordersGateway.emitPosCreated(createdOrder);

    return createdOrder;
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

  private async markPaymentSetupFailed(orderId: string, actorId: string) {
    await this.prisma.$transaction(async (tx) => {
      await tx.order.updateMany({
        where: { id: orderId, paymentStatus: { not: PaymentStatus.PAID } },
        data: { paymentStatus: PaymentStatus.FAILED },
      });
      const existing = await tx.orderHistory.findFirst({
        where: { orderId, action: 'PAYMENT_SETUP_FAILED' },
        select: { id: true },
      });
      if (!existing) {
        await tx.orderHistory.create({
          data: {
            orderId,
            actorId,
            action: 'PAYMENT_SETUP_FAILED',
            note: 'Không thể thiết lập thanh toán. Có thể thử lại trên đơn hàng.',
          },
        });
      }
    });
  }
}
