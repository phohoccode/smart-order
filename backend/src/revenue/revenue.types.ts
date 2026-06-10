import { OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';

export type RevenueRange = {
  from?: Date;
  to?: Date;
};

export type RevenueSummary = {
  totalRevenue: number;
  totalOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  paidOrders: number;
  averageOrderValue: number;
};

export type RevenuePoint = {
  label: string;
  revenue: number;
  orders: number;
};

export type TopProduct = {
  productId: string;
  productName: string;
  quantity: number;
  revenue: number;
};

export type CountPoint<T extends string = string> = {
  key: T;
  label: string;
  count: number;
};

export type OrderStats = {
  byStatus: CountPoint<OrderStatus>[];
  byPaymentMethod: CountPoint<PaymentMethod | 'UNKNOWN'>[];
  byPaymentStatus: CountPoint<PaymentStatus>[];
};
