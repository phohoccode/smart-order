import { LayoutDashboard } from "lucide-react";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import {
  DashboardKpiCards,
  DashboardRecentOrders,
  DashboardShortcuts,
} from "@/features/dashboard/dashboard-overview";
import { getDashboardOverview } from "@/features/dashboard/api";
import {
  RevenueLineChart,
  TopProductChart,
} from "@/features/revenue/revenue-charts";

export default async function AdminDashboardPage() {
  const overview = await getDashboardOverview();

  return (
    <AdminPage>
      <AdminPageHeader
        description="Theo dõi tình hình vận hành hôm nay, đơn cần xử lý và hoạt động bán hàng gần đây."
        icon={LayoutDashboard}
        title="Tổng quan"
      />
      <DashboardKpiCards overview={overview} />
      <div className="grid gap-4 xl:grid-cols-2">
        <RevenueLineChart data={overview.revenueTrend} title="Doanh thu 7 ngày" />
        <TopProductChart data={overview.topProducts} title="Top 5 sản phẩm 7 ngày" />
        <DashboardRecentOrders orders={overview.recentOrders} />
        <DashboardShortcuts />
      </div>
    </AdminPage>
  );
}
