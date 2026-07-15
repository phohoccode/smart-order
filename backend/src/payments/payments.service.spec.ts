import { ConflictException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  UserRole,
} from '@prisma/client';
import { MailService } from '../mail/mail.service';
import { OrdersGateway } from '../orders/orders.gateway';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { PaymentsGateway } from './payments.gateway';
import { PaymentsService } from './payments.service';

function paymentFixture(
  method: PaymentMethod,
  overrides: Record<string, unknown> = {},
) {
  return {
    id: 'payment-1',
    orderId: 'order-1',
    provider: method === PaymentMethod.CASH ? 'CASH' : 'MANUAL_QR',
    method,
    status: PaymentStatus.PAID,
    amount: 100_000,
    qrCodeUrl: null,
    providerResponse: null,
    providerRaw: null,
    paidAt: new Date('2026-07-15T00:00:00.000Z'),
    logs: [],
    order: {
      id: 'order-1',
      customerId: 'customer-1',
      paymentStatus: PaymentStatus.PAID,
      status: OrderStatus.PENDING,
      updatedAt: new Date('2026-07-15T00:00:00.000Z'),
    },
    ...overrides,
  };
}

function orderFixture(method: PaymentMethod) {
  return {
    id: 'order-1',
    orderCode: 'SO-1',
    customerId: 'customer-1',
    customerName: 'Khách hàng',
    customerPhone: '0900000000',
    customer: {
      id: 'customer-1',
      name: 'Khách hàng',
      email: 'customer@example.com',
      phone: '0900000000',
    },
    items: [],
    paymentMethod: method,
    paymentStatus: PaymentStatus.UNPAID,
    status: OrderStatus.PENDING,
    totalAmount: 100_000,
    updatedAt: new Date('2026-07-15T00:00:00.000Z'),
  };
}

function createService() {
  const prisma = {
    $transaction: jest.fn(),
    order: { findFirst: jest.fn(), findUnique: jest.fn() },
    payment: {
      findFirst: jest.fn(),
      findUniqueOrThrow: jest.fn(),
    },
  };
  const mail = { sendPaymentSuccess: jest.fn() };
  const settings = { findAll: jest.fn() };
  const paymentsGateway = {
    emitPaymentPaid: jest.fn(),
    emitPaymentUpdated: jest.fn(),
  };
  const ordersGateway = { emitUpdated: jest.fn() };
  const service = new PaymentsService(
    prisma as unknown as PrismaService,
    {} as ConfigService,
    mail as unknown as MailService,
    settings as unknown as SettingsService,
    paymentsGateway as unknown as PaymentsGateway,
    ordersGateway as unknown as OrdersGateway,
  );

  return {
    mail,
    ordersGateway,
    paymentsGateway,
    prisma,
    service,
    settings,
  };
}

const staffUser = {
  id: 'staff-1',
  email: 'staff@example.com',
  role: UserRole.STAFF,
  status: 'ACTIVE',
  permissions: [],
} as const;

describe('PaymentsService conditional transitions', () => {
  it('allows only one cash transition across concurrent requests', async () => {
    const {
      mail,
      ordersGateway,
      paymentsGateway,
      prisma,
      service,
      settings,
    } = createService();
    const order = orderFixture(PaymentMethod.CASH);
    const payment = paymentFixture(PaymentMethod.CASH);
    settings.findAll.mockResolvedValue({ cashPaymentEnabled: true });
    prisma.order.findFirst.mockResolvedValue(order);
    prisma.order.findUnique.mockResolvedValue({
      orderCode: order.orderCode,
      customer: { email: order.customer.email },
    });
    prisma.payment.findUniqueOrThrow.mockResolvedValue(payment);

    let claimed = false;
    let resolveCreatedPayment: (id: string) => void = () => undefined;
    const createdPayment = new Promise<string>((resolve) => {
      resolveCreatedPayment = resolve;
    });
    const tx = {
      order: {
        updateMany: jest.fn().mockImplementation(() => {
          if (claimed) return Promise.resolve({ count: 0 });
          claimed = true;
          return Promise.resolve({ count: 1 });
        }),
      },
      payment: {
        create: jest.fn().mockImplementation(() => {
          resolveCreatedPayment(payment.id);
          return Promise.resolve(payment);
        }),
        findFirst: jest.fn().mockImplementation(async () => ({
          id: await createdPayment,
        })),
      },
    };
    prisma.$transaction.mockImplementation(
      (callback: (client: typeof tx) => unknown) => callback(tx),
    );

    const results = await Promise.all(
      Array.from({ length: 10 }, () =>
        service.payCash(staffUser, {
          orderId: order.id,
          cashReceived: 120_000,
        }),
      ),
    );

    expect(results).toHaveLength(10);
    expect(tx.payment.create).toHaveBeenCalledTimes(1);
    expect(mail.sendPaymentSuccess).toHaveBeenCalledTimes(1);
    expect(paymentsGateway.emitPaymentPaid).toHaveBeenCalledTimes(1);
    expect(ordersGateway.emitUpdated).toHaveBeenCalledTimes(1);
  });

  it('rejects cash confirmation for a non-cash order', async () => {
    const { prisma, service, settings } = createService();
    settings.findAll.mockResolvedValue({ cashPaymentEnabled: true });
    prisma.order.findFirst.mockResolvedValue(orderFixture(PaymentMethod.PAYOS));

    await expect(
      service.payCash(staffUser, {
        orderId: 'order-1',
        cashReceived: 120_000,
      }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('allows only one manual QR confirmation across concurrent requests', async () => {
    const {
      mail,
      ordersGateway,
      paymentsGateway,
      prisma,
      service,
    } = createService();
    const pendingPayment = paymentFixture(PaymentMethod.QR, {
      status: PaymentStatus.PENDING,
      provider: 'MANUAL_QR',
      order: {
        id: 'order-1',
        customerId: 'customer-1',
        paymentMethod: PaymentMethod.QR,
        paymentStatus: PaymentStatus.PENDING,
        status: OrderStatus.PENDING,
      },
    });
    const paidPayment = paymentFixture(PaymentMethod.QR);
    prisma.payment.findFirst.mockResolvedValue(pendingPayment);
    prisma.payment.findUniqueOrThrow.mockResolvedValue(paidPayment);
    prisma.order.findUnique.mockResolvedValue({
      orderCode: 'SO-1',
      customer: { email: 'customer@example.com' },
    });

    let claimed = false;
    let paymentStatus = PaymentStatus.PENDING;
    const tx = {
      order: {
        updateMany: jest.fn().mockImplementation(() => {
          if (claimed) return Promise.resolve({ count: 0 });
          claimed = true;
          return Promise.resolve({ count: 1 });
        }),
      },
      payment: {
        updateMany: jest.fn().mockImplementation(() => {
          paymentStatus = PaymentStatus.PAID;
          return Promise.resolve({ count: 1 });
        }),
        findUnique: jest.fn().mockImplementation(() =>
          Promise.resolve({ status: paymentStatus }),
        ),
      },
      paymentLog: { create: jest.fn() },
    };
    prisma.$transaction.mockImplementation(
      (callback: (client: typeof tx) => unknown) => callback(tx),
    );

    const results = await Promise.all(
      Array.from({ length: 10 }, () =>
        service.confirmManualPayment(staffUser, pendingPayment.id),
      ),
    );

    expect(results).toHaveLength(10);
    expect(tx.payment.updateMany).toHaveBeenCalledTimes(1);
    expect(tx.paymentLog.create).toHaveBeenCalledTimes(1);
    expect(mail.sendPaymentSuccess).toHaveBeenCalledTimes(1);
    expect(paymentsGateway.emitPaymentPaid).toHaveBeenCalledTimes(1);
    expect(ordersGateway.emitUpdated).toHaveBeenCalledTimes(1);
  });
});
