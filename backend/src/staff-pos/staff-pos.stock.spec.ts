import { BadRequestException } from '@nestjs/common';
import {
  OrderType,
  PaymentMethod,
  ProductStatus,
  UserRole,
} from '@prisma/client';
import type { AuthUser } from '../common/types/auth-user';
import { OrdersGateway } from '../orders/orders.gateway';
import { PaymentsService } from '../payments/payments.service';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { StaffPosService } from './staff-pos.service';

const staffUser: AuthUser = {
  id: 'staff-1',
  name: 'Staff',
  email: 'staff@example.com',
  phone: null,
  role: UserRole.STAFF,
  isVip: false,
  permissions: ['pos:use'],
};

function productFixture(stock: number) {
  return {
    id: 'product-1',
    name: 'Iced Milk Coffee',
    price: 30_000,
    stock,
    status: ProductStatus.ACTIVE,
    deletedAt: null,
  };
}

function createService(products: ReturnType<typeof productFixture>[]) {
  const transaction = {
    order: { create: jest.fn().mockResolvedValue({ id: 'order-1' }) },
    payment: { create: jest.fn() },
    product: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
  };
  const prisma = {
    $transaction: jest.fn((callback: (tx: typeof transaction) => unknown) =>
      callback(transaction),
    ),
    order: {
      count: jest.fn().mockResolvedValue(0),
      findUniqueOrThrow: jest.fn(),
    },
    product: { findMany: jest.fn().mockResolvedValue(products) },
  };
  const settings = {
    findAll: jest.fn().mockResolvedValue({
      cashPaymentEnabled: true,
      payosPaymentEnabled: true,
      qrPaymentEnabled: true,
    }),
  };
  const payments = { emitPaymentRealtime: jest.fn() };
  const gateway = { emitPosCreated: jest.fn() };
  const service = new StaffPosService(
    prisma as unknown as PrismaService,
    settings as unknown as SettingsService,
    payments as unknown as PaymentsService,
    gateway as unknown as OrdersGateway,
  );

  return { prisma, service, transaction };
}

async function expectPosError(promise: Promise<unknown>, errorCode: string) {
  try {
    await promise;
    throw new Error('Expected POS order creation to fail.');
  } catch (error) {
    expect(error).toBeInstanceOf(BadRequestException);
    expect((error as BadRequestException).getResponse()).toMatchObject({
      errorCode,
    });
  }
}

describe('StaffPosService inventory', () => {
  it('rejects a product with zero stock before creating an order', async () => {
    const { prisma, service } = createService([productFixture(0)]);

    await expectPosError(
      service.createOrder(staffUser, {
        items: [{ productId: 'product-1', quantity: 1 }],
        orderType: OrderType.DINE_IN,
        paymentMethod: PaymentMethod.CASH,
        cashReceived: 30_000,
      }),
      'POS_STOCK_CHANGED',
    );

    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('rejects duplicate product lines in a POS payload', async () => {
    const { prisma, service } = createService([productFixture(10)]);

    await expectPosError(
      service.createOrder(staffUser, {
        items: [
          { productId: 'product-1', quantity: 1 },
          { productId: 'product-1', quantity: 1 },
        ],
        orderType: OrderType.DINE_IN,
        paymentMethod: PaymentMethod.CASH,
        cashReceived: 60_000,
      }),
      'POS_DUPLICATE_PRODUCT',
    );

    expect(prisma.product.findMany).not.toHaveBeenCalled();
  });

  it('rejects when stock changes during the order transaction', async () => {
    const { service, transaction } = createService([productFixture(1)]);
    transaction.product.updateMany.mockResolvedValue({ count: 0 });

    await expectPosError(
      service.createOrder(staffUser, {
        items: [{ productId: 'product-1', quantity: 1 }],
        orderType: OrderType.DINE_IN,
        paymentMethod: PaymentMethod.CASH,
        cashReceived: 30_000,
      }),
      'POS_STOCK_CHANGED',
    );

    expect(transaction.payment.create).not.toHaveBeenCalled();
  });

  it('returns current stock including products that reached zero', async () => {
    const product = productFixture(0);
    const { prisma, service } = createService([product]);

    await expect(
      service.findProductAvailability(['product-1']),
    ).resolves.toEqual([product]);
    expect(prisma.product.findMany).toHaveBeenCalledTimes(1);
  });
});
