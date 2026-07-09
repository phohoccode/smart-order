import { LayoutDashboard } from "lucide-react";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import {
  OrderStatusBars,
  PaymentMethodChart,
  RevenueLineChart,
  TopProductChart,
} from "@/features/revenue/revenue-charts";
import { RevenueSummaryCards } from "@/features/revenue/summary-cards";
import {
  getOrderStats,
  getRevenueDaily,
  getRevenueSummary,
  getTopProduct,
} from "@/features/revenue/api";

export default async function AdminDashboardPage() {
  const [summary, dailyRevenue, topProduct, orderStats] = await Promise.all([
    getRevenueSummary(),
    getRevenueDaily(),
    getTopProduct(),
    getOrderStats(),
  ]);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Tổng quan doanh thu, hiệu quả đơn hàng, sản phẩm bán ra và phương thức thanh toán."
        icon={LayoutDashboard}
        title="Tổng quan"
      />
      <RevenueSummaryCards summary={summary} />
      <div className="grid gap-4 xl:grid-cols-2">
        <RevenueLineChart data={dailyRevenue} />
        <TopProductChart data={topProduct} />
        <PaymentMethodChart data={orderStats.byPaymentMethod} />
        <OrderStatusBars data={orderStats.byStatus} />
      </div>
    </AdminPage>
  );
}
