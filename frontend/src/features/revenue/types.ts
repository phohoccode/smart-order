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

export type CountPoint = {
  key: string;
  label: string;
  count: number;
};

export type OrderStats = {
  byStatus: CountPoint[];
  byPaymentMethod: CountPoint[];
  byPaymentStatus: CountPoint[];
};

export type RevenueRange = {
  from?: string;
  to?: string;
};

