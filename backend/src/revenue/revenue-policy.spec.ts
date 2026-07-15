import { OrderStatus, PaymentStatus } from '@prisma/client';
import { recognizedRevenueOrderWhere } from './revenue-policy';

describe('recognized revenue policy', () => {
  it('requires captured payment and excludes cancelled orders', () => {
    expect(recognizedRevenueOrderWhere).toEqual({
      paymentStatus: PaymentStatus.PAID,
      status: { not: OrderStatus.CANCELLED },
    });
  });
});
