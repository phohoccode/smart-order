import { ConflictException } from '@nestjs/common';
import {
  DiscountType,
  OrderItemStatus,
  OrderStatus,
  PaymentStatus,
} from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { MailService } from '../mail/mail.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { PromotionsService } from '../promotions/promotions.service';
import { SettingsService } from '../settings/settings.service';
import { OrdersGateway } from './orders.gateway';
import { OrdersService } from './orders.service';

function createService() {
  const prisma = {
    $transaction: jest.fn(),
    order: { findUnique: jest.fn() },
  };
  const mail = {
    sendOrderCancelled: jest.fn(),
  };
  const auditLogs = { record: jest.fn() };
  const notifications = { create: jest.fn() };
  const gateway = {
    emitStatusChanged: jest.fn(),
    emitUpdated: jest.fn(),
  };
  const service = new OrdersService(
    prisma as unknown as PrismaService,
    {} as PromotionsService,
    mail as unknown as MailService,
    auditLogs as unknown as AuditLogsService,
    {} as SettingsService,
    notifications as unknown as NotificationsService,
    gateway as unknown as OrdersGateway,
  );

  return { auditLogs, gateway, mail, notifications, prisma, service };
}

function orderFixture(overrides: Record<string, unknown> = {}) {
  const now = new Date('2026-07-15T00:00:00.000Z');
  return {
    id: 'order-1',
    orderCode: 'SO-1',
    status: OrderStatus.PENDING,
    paymentStatus: PaymentStatus.UNPAID,
    customerId: null,
    customer: null,
    updatedAt: now,
    discountAmount: 0,
    baseDeliveryFee: 10_000,
    freeDeliveryThreshold: 50_000,
    promotionDiscountType: null,
    promotionDiscountValue: null,
    promotionMinOrderValue: null,
    items: [
      {
        id: 'item-1',
        productId: 'product-1',
        productName: 'Món 1',
        price: 40_000,
        quantity: 1,
        status: OrderItemStatus.ACTIVE,
      },
      {
        id: 'item-2',
        productId: 'product-2',
        productName: 'Món 2',
        price: 20_000,
        quantity: 1,
        status: OrderItemStatus.ACTIVE,
      },
    ],
    ...overrides,
  };
}

describe('OrdersService P0 safeguards', () => {
  it('rejects cancelling a paid order before transaction or side effects', async () => {
    const { gateway, mail, notifications, prisma, service } = createService();
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(
        orderFixture({ paymentStatus: PaymentStatus.PAID }) as never,
      );

    await expect(
      service.cancel('order-1', 'actor-1', { reason: 'Test' }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
    expect(notifications.create).not.toHaveBeenCalled();
    expect(mail.sendOrderCancelled).not.toHaveBeenCalled();
    expect(gateway.emitUpdated).not.toHaveBeenCalled();
  });

  it('returns an already cancelled order without restoring stock twice', async () => {
    const { prisma, service } = createService();
    const cancelled = orderFixture({ status: OrderStatus.CANCELLED });
    jest.spyOn(service, 'findOne').mockResolvedValue(cancelled as never);

    await expect(
      service.cancel('order-1', 'actor-1', { reason: 'Retry' }),
    ).resolves.toBe(cancelled);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('cancels an unpaid order atomically and releases promotion once', async () => {
    const { gateway, mail, prisma, service } = createService();
    const pending = orderFixture();
    const cancelled = orderFixture({ status: OrderStatus.CANCELLED });
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValueOnce(pending as never)
      .mockResolvedValueOnce(cancelled as never);
    const tx = {
      order: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
      orderHistory: { create: jest.fn() },
      product: { update: jest.fn() },
      promotionUsage: {
        findMany: jest.fn().mockResolvedValue([{ promotionId: 'promo-1' }]),
        deleteMany: jest.fn(),
      },
      promotion: { updateMany: jest.fn() },
    };
    prisma.$transaction.mockImplementation(
      (callback: (client: typeof tx) => unknown) => callback(tx),
    );

    await service.cancel('order-1', 'actor-1', { reason: 'Test' });

    expect(tx.order.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          id: 'order-1',
          paymentStatus: { not: PaymentStatus.PAID },
          status: OrderStatus.PENDING,
        },
      }),
    );
    expect(tx.product.update).toHaveBeenCalledTimes(2);
    expect(tx.promotion.updateMany).toHaveBeenCalledTimes(1);
    expect(tx.promotionUsage.deleteMany).toHaveBeenCalledTimes(1);
    expect(mail.sendOrderCancelled).toHaveBeenCalledTimes(1);
    expect(gateway.emitUpdated).toHaveBeenCalledTimes(1);
  });

  it('rejects cancelling an item from a paid order', async () => {
    const { prisma, service } = createService();
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(
        orderFixture({ paymentStatus: PaymentStatus.PAID }) as never,
      );

    await expect(
      service.cancelItem('order-1', 'item-1', 'actor-1', { reason: 'Test' }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('rejects cancelling the last active item', async () => {
    const { prisma, service } = createService();
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValue(
        orderFixture({ items: [orderFixture().items[0]] }) as never,
      );

    await expect(
      service.cancelItem('order-1', 'item-1', 'actor-1', { reason: 'Test' }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('recalculates promotion and delivery totals before cancelling an item', async () => {
    const { auditLogs, prisma, service } = createService();
    const original = orderFixture({
      discountAmount: 10_000,
      promotionDiscountType: DiscountType.FIXED_AMOUNT,
      promotionDiscountValue: 10_000,
      promotionMinOrderValue: 50_000,
    });
    const updated = orderFixture({
      items: [
        { ...orderFixture().items[0], status: OrderItemStatus.CANCELLED },
        orderFixture().items[1],
      ],
    });
    jest
      .spyOn(service, 'findOne')
      .mockResolvedValueOnce(original as never)
      .mockResolvedValueOnce(updated as never);
    const tx = {
      order: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
      orderItem: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
      product: { update: jest.fn() },
      orderHistory: { create: jest.fn() },
      promotionUsage: {
        findMany: jest.fn().mockResolvedValue([{ promotionId: 'promo-1' }]),
        deleteMany: jest.fn(),
      },
      promotion: { updateMany: jest.fn() },
    };
    prisma.$transaction.mockImplementation(
      (callback: (client: typeof tx) => unknown) => callback(tx),
    );

    await service.cancelItem('order-1', 'item-1', 'actor-1', {
      reason: 'Test',
    });

    expect(tx.order.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: {
          subtotalAmount: 20_000,
          discountAmount: 0,
          deliveryFee: 10_000,
          totalAmount: 30_000,
        },
      }),
    );
    expect(tx.product.update).toHaveBeenCalledTimes(1);
    expect(tx.promotion.updateMany).toHaveBeenCalledTimes(1);
    expect(auditLogs.record).toHaveBeenCalledTimes(1);
  });

  it('returns an existing checkout without consuming the cart again', async () => {
    const { prisma, service } = createService();
    prisma.order.findUnique.mockResolvedValue({ id: 'order-1' });
    const existing = orderFixture();
    jest.spyOn(service, 'findMyOne').mockResolvedValue(existing as never);

    await expect(
      service.create(
        'customer-1',
        { deliveryAddressId: 'address-1' },
        '57dcca54-2187-4a91-b3b0-c14b799f74c4',
      ),
    ).resolves.toBe(existing);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
