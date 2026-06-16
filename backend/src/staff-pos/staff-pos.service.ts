import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  OrderStatus,
  OrderType,
  PaymentMethod,
  PaymentStatus,
  Prisma,
  ProductStatus,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { buildTransferContent } from '../settings/transfer-content';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';

@Injectable()
export class StaffPosService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly settingsService: SettingsService,
  ) {}

  async findProducts(query: {
    categoryId?: string;
    limit?: string;
    page?: string;
    search?: string;
  }) {
    const page = Math.max(1, Number(query.page) || 1);
    const requestedLimit = Math.max(1, Number(query.limit) || 12);
    const limit = Math.min(requestedLimit, 50);
    const skip = (page - 1) * limit;
    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      status: ProductStatus.ACTIVE,
      category: { isActive: true, deletedAt: null },
      categoryId: query.categoryId || undefined,
      OR: query.search
        ? [
            { name: { contains: query.search } },
            { slug: { contains: query.search } },
            { description: { contains: query.search } },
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
        include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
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
        meta: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    };
  }

  async createOrder(staffId: string, dto: CreatePosOrderDto) {
    if (!dto.items.length) throw new BadRequestException('POS cart is empty.');
    if (dto.orderType === OrderType.DELIVERY)
      throw new BadRequestException(
        'POS only supports dine-in or pickup orders.',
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
      dto.paymentMethod === PaymentMethod.PAYOS &&
      !settings.payosPaymentEnabled
    ) {
      throw new BadRequestException('PayOS hiện đang tạm tắt.');
    }

    const productIds = dto.items.map((item) => item.productId);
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
        throw new BadRequestException(
          'One or more products are not available.',
        );
      if (item.quantity > product.stock)
        throw new BadRequestException(`${product.name} exceeds stock.`);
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
        : PaymentStatus.PENDING;

    if (
      dto.paymentMethod === PaymentMethod.CASH &&
      (dto.cashReceived ?? 0) < subtotal
    ) {
      throw new BadRequestException('Cash received is less than order total.');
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
          throw new BadRequestException(
            `${product?.name ?? 'Product'} is no longer available in the requested quantity.`,
          );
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

      if (
        dto.paymentMethod === PaymentMethod.QR ||
        dto.paymentMethod === PaymentMethod.PAYOS
      ) {
        const provider =
          dto.paymentMethod === PaymentMethod.PAYOS ? 'PAYOS' : 'QR';
        const providerRef = `${provider}-POS-${orderCode}-${Date.now()}`;
        const qrPayload = buildTransferContent(
          settings.defaultTransferContent,
          {
            amount: subtotal,
            orderCode,
            providerRef,
          },
        );
        await tx.payment.create({
          data: {
            orderId: created.id,
            provider,
            method: dto.paymentMethod,
            status: PaymentStatus.PENDING,
            amount: subtotal,
            transactionId: randomUUID(),
            providerRef,
            checkoutUrl: `/staff/orders/${created.id}/payment?providerRef=${providerRef}`,
            qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(qrPayload)}`,
            logs: {
              create: {
                eventType: 'POS_QR_CREATED',
                payload: { providerRef, qrPayload },
              },
            },
          },
        });
      }

      return created;
    });

    return this.prisma.order.findUniqueOrThrow({
      where: { id: order.id },
      include: { items: true, payments: true, histories: true },
    });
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
}
