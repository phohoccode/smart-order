import { LayoutDashboard } from "lucide-react";
import { AdminDashboardLoading } from "@/components/admin/layout";

export default function DashboardLoading() {
  return (
    <AdminDashboardLoading
      description="Theo dõi tình hình vận hành hôm nay, đơn cần xử lý và hoạt động bán hàng gần đây."
      icon={LayoutDashboard}
      stats={4}
      title="Tổng quan"
    />
  );
}
