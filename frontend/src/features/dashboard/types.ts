import type { RevenuePoint, TopProduct } from "@/features/revenue/types";

export type DashboardOverview = {
  kpis: {
    activeOrders: number;
    newOrdersToday: number;
    pendingOrders: number;
    revenueToday: number;
  };
  recentOrders: Array<{
    id: string;
    orderCode: string;
    customerName: string | null;
    status: string;
    totalAmount: number;
    createdAt: string;
  }>;
  revenueTrend: RevenuePoint[];
  topProducts: TopProduct[];
};
