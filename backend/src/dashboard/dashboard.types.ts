import { OrderStatus } from '@prisma/client';
import { RevenuePoint, TopProduct } from '../revenue/revenue.types';

export type DashboardRecentOrder = {
  id: string;
  orderCode: string;
  customerName: string | null;
  status: OrderStatus;
  totalAmount: number;
  createdAt: Date;
};

export type DashboardOverview = {
  kpis: {
    activeOrders: number;
    newOrdersToday: number;
    pendingOrders: number;
    revenueToday: number;
  };
  recentOrders: DashboardRecentOrder[];
  revenueTrend: RevenuePoint[];
  topProducts: TopProduct[];
};
