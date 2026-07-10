import { ChartColumn } from "lucide-react";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLabel, paymentStatusLabel } from "@/constants/labels";
import {
  OrderStatusBars,
  PaymentMethodChart,
  TopProductChart,
} from "@/features/revenue/revenue-charts";
import { RevenueAnalytics } from "@/features/revenue/revenue-analytics";
import { RevenueFilters } from "@/features/revenue/revenue-filters";
import { RevenueSummaryCards } from "@/features/revenue/summary-cards";
import {
  getOrderStats,
  getRevenueDaily,
  getRevenueSummary,
  getTopProduct,
} from "@/features/revenue/api";
import type { RevenueRange } from "@/features/revenue/types";

export default async function AdminRevenuePage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const params = await searchParams;
  const range: RevenueRange = { from: params.from, to: params.to };
  const [summary, daily, topProduct, orderStats] = await Promise.all([
    getRevenueSummary(range),
    getRevenueDaily(range),
    getTopProduct(range),
    getOrderStats(range),
  ]);

  return (
    <AdminPage>
      <AdminPageHeader
        actions={<RevenueFilters range={range} />}
        description="Theo dõi doanh thu theo ngày, tuần, tháng và năm kể từ khi hoàn thành hoặc đơn đã thanh toán."
        icon={ChartColumn}
        title="Doanh thu"
      />
      <RevenueSummaryCards summary={summary} />
      <RevenueAnalytics daily={daily} range={range} />
      <div className="grid gap-4 xl:grid-cols-2">
        <TopProductChart data={topProduct} />
        <PaymentMethodChart data={orderStats.byPaymentMethod} />
        <OrderStatusBars data={orderStats.byStatus} />
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Trạng thái thanh toán</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {orderStats.byPaymentStatus.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
              >
                <span className="font-medium">
                  {getLabel(paymentStatusLabel, item.key, item.label)}
                </span>
                <span className="text-muted-foreground">
                  {item.count.toLocaleString("vi-VN")}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminPage>
  );
}
