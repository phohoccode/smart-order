import {
  OrderStatus,
  OrderType,
  PaymentMethod,
  PaymentStatus,
  ProductStatus,
  UserRole,
} from '@prisma/client';
import { OrdersGateway } from '../orders/orders.gateway';
import { PaymentsService } from '../payments/payments.service';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { StaffPosService } from './staff-pos.service';

describe('StaffPosService payment orchestration', () => {
  it('returns the committed order as FAILED when PayOS setup fails', async () => {
    const product = {
      id: 'product-1',
      name: 'Món thử nghiệm',
      price: 50_000,
      stock: 10,
      status: ProductStatus.ACTIVE,
      deletedAt: null,
    };
    const committedOrder = { id: 'order-1' };
    const failedOrder = {
      id: committedOrder.id,
      orderCode: 'SO-TEST',
      staffId: 'staff-1',
      status: OrderStatus.PENDING,
      paymentMethod: PaymentMethod.PAYOS,
      paymentStatus: PaymentStatus.FAILED,
      items: [],
      payments: [],
      histories: [{ action: 'PAYMENT_SETUP_FAILED' }],
    };
    const createTx = {
      order: { create: jest.fn().mockResolvedValue(committedOrder) },
      payment: { create: jest.fn() },
      product: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
    };
    const failureTx = {
      order: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
      orderHistory: {
        create: jest.fn(),
        findFirst: jest.fn().mockResolvedValue(null),
      },
    };
    const prisma = {
      $transaction: jest
        .fn()
        .mockImplementationOnce((callback: (tx: typeof createTx) => unknown) =>
          callback(createTx),
        )
        .mockImplementationOnce((callback: (tx: typeof failureTx) => unknown) =>
          callback(failureTx),
        ),
      order: {
        count: jest.fn().mockResolvedValue(0),
        findUniqueOrThrow: jest.fn().mockResolvedValue(failedOrder),
      },
      product: { findMany: jest.fn().mockResolvedValue([product]) },
    };
    const settings = {
      findAll: jest.fn().mockResolvedValue({
        cashPaymentEnabled: true,
        payosPaymentEnabled: true,
        qrPaymentEnabled: true,
      }),
    };
    const payments = {
      createPayosPayment: jest
        .fn()
        .mockRejectedValue(new Error('Provider timeout')),
      emitPaymentRealtime: jest.fn(),
    };
    const gateway = { emitPosCreated: jest.fn() };
    const service = new StaffPosService(
      prisma as unknown as PrismaService,
      settings as unknown as SettingsService,
      payments as unknown as PaymentsService,
      gateway as unknown as OrdersGateway,
    );

    await expect(
      service.createOrder(
        {
          id: 'staff-1',
          name: 'Staff',
          email: 'staff@example.com',
          phone: null,
          role: UserRole.STAFF,
          isVip: false,
          permissions: ['pos:use'],
        },
        {
          items: [{ productId: product.id, quantity: 1 }],
          orderType: OrderType.DINE_IN,
          paymentMethod: PaymentMethod.PAYOS,
        },
      ),
    ).resolves.toBe(failedOrder);

    expect(failureTx.order.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { paymentStatus: PaymentStatus.FAILED },
      }),
    );
    expect(failureTx.orderHistory.create).toHaveBeenCalledTimes(1);
    expect(gateway.emitPosCreated).toHaveBeenCalledWith(failedOrder);
  });
});
