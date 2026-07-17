import { ChartColumn } from "lucide-react";
import { AdminDashboardLoading } from "@/components/admin/layout";

export default function RevenueLoading() {
  return (
    <AdminDashboardLoading
      description="Theo dõi doanh thu theo ngày, tuần, tháng và năm."
      icon={ChartColumn}
      stats={4}
      title="Doanh thu"
    />
  );
}
