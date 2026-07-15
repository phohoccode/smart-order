import { OrderStatus, PaymentStatus, Prisma } from '@prisma/client';

// Revenue is recognized only after money is captured and excludes cancelled
// orders. Completed-but-unpaid orders and legacy paid-cancelled rows are not
// financial revenue.
export const recognizedRevenueOrderWhere = {
  paymentStatus: PaymentStatus.PAID,
  status: { not: OrderStatus.CANCELLED },
} satisfies Prisma.OrderWhereInput;
