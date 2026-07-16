import { MapPin } from "lucide-react";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getPaginatedDeliveryZones } from "@/features/customers/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

function formatCurrency(value: string) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(value))} VNĐ`;
}

export default async function StaffDeliveryZonesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!(await hasStaffPermission("delivery-zones:manage"))) {
    return <ForbiddenState />;
  }

  const params = await searchParams;
  const zones = await getPaginatedDeliveryZones({
    limit: Number(params.limit ?? 10) || 10,
    page: Number(params.page ?? 1) || 1,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh khu vực giao hàng và phí vận chuyển."
        icon={MapPin}
        title="Khu vực giao hàng"
      />
      <Card>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {zones.items.map((zone) => (
            <div className="rounded-lg border p-4" key={zone.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{zone.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {zone.description ?? "Không có mô tả"}
                  </div>
                </div>
                <StatusBadge tone={zone.isActive ? "success" : "neutral"}>
                  {zone.isActive ? "Đang bật" : "Đã tắt"}
                </StatusBadge>
              </div>
              <div className="mt-3 text-sm font-medium text-primary">
                {zone.deliveryFee === null
                  ? "Phí theo cài đặt mặc định"
                  : `Phí ${formatCurrency(zone.deliveryFee)}`}
              </div>
            </div>
          ))}
          {!zones.items.length ? (
            <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground md:col-span-2">
              Chưa có khu vực giao hàng.
            </div>
          ) : null}
        </CardContent>
      </Card>
      <AdminPagination
        itemLabel="khu vực"
        limit={zones.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={zones.meta.page}
        total={zones.meta.total}
        totalPages={zones.meta.totalPages}
      />
    </div>
  );
}
