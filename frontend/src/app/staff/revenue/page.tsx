import { ChartColumn, CircleDollarSign, ShoppingBag } from "lucide-react";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getRevenueSummary, getTopProduct } from "@/features/revenue/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

function formatCurrency(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} VNĐ`;
}

export default async function StaffRevenuePage() {
  if (!(await hasStaffPermission("revenue:view"))) {
    return <ForbiddenState />;
  }

  const [summary, topProducts] = await Promise.all([
    getRevenueSummary(),
    getTopProduct(),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh doanh thu và sản phẩm bán chạy."
        icon={ChartColumn}
        title="Doanh thu"
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CircleDollarSign className="size-4 text-primary" />
              Tổng doanh thu
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {formatCurrency(summary.totalRevenue)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShoppingBag className="size-4 text-primary" />
              Tổng đơn hàng
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {summary.totalOrders}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Giá trị trung bình</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {formatCurrency(summary.averageOrderValue)}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Sản phẩm bán chạy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {topProducts.slice(0, 8).map((product) => (
            <div
              className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm"
              key={product.productId}
            >
              <div className="font-medium">{product.productName}</div>
              <div className="text-muted-foreground">
                {product.quantity} món - {formatCurrency(product.revenue)}
              </div>
            </div>
          ))}
          {!topProducts.length ? (
            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
              Chưa có dữ liệu sản phẩm bán chạy.
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
