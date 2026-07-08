import { MapPin, Power, PowerOff, Trash2, Truck } from "lucide-react";

import { AdminMainScrollGuard } from "@/components/admin/admin-main-scroll-guard";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { SubmitButton } from "@/components/shared/loading-button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createDeliveryZoneAction,
  deleteDeliveryZoneAction,
  updateDeliveryZoneAction,
  updateDeliveryZoneStatusAction,
} from "@/features/customers/actions";
import { getPaginatedDeliveryZones } from "@/features/customers/api";
import { DeliveryZoneForm } from "@/features/customers/delivery-zone-form";

const DELIVERY_ZONE_PAGE_LIMIT = 10;

function formatCurrency(value: number | string) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(value) || 0)} VND`;
}

export default async function AdminDeliveryZonesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const requestedPage = Math.max(1, Number(params.page ?? 1) || 1);
  const zones = await getPaginatedDeliveryZones({
    limit: DELIVERY_ZONE_PAGE_LIMIT,
    page: requestedPage,
  });

  return (
    <div className="space-y-6">
      <AdminMainScrollGuard />
      <PageHeader
        description="Quản lý khu vực giao hàng và phí giao hàng."
        icon={MapPin}
        title="Khu vực giao hàng"
      />

      <Card>
        <CardHeader className="border-b">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <Truck className="size-5" />
            </div>
            <div>
              <CardTitle>Khu vực giao hàng mới</CardTitle>
              <CardDescription>
                Thêm khu vực mới, thiết lập phí giao hàng và bán kính phục vụ.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <DeliveryZoneForm action={createDeliveryZoneAction} />
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-base font-semibold">
              Danh sách khu vực giao hàng
            </h2>
            <p className="text-sm text-muted-foreground">
              Quản lý trạng thái, phí và mô tả từng khu vực.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            {zones.total} khu vực
          </div>
        </div>

        <div className="grid gap-4">
          {zones.items.map((zone) => (
            <Card className="overflow-visible" key={zone.id}>
              <CardHeader className="border-b">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg">{zone.name}</CardTitle>
                      <StatusBadge tone={zone.isActive ? "success" : "neutral"}>
                        {zone.isActive ? "Đang bật" : "Đã tắt"}
                      </StatusBadge>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Truck className="size-4 text-primary" />
                        Phí:{" "}
                        <span className="font-medium text-foreground">
                          {formatCurrency(zone.deliveryFee)}
                        </span>
                      </span>
                      {zone.radiusKm ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-4 text-primary" />
                          Bán kính:{" "}
                          <span className="font-medium text-foreground">
                            {Number(zone.radiusKm).toLocaleString("vi-VN")} km
                          </span>
                        </span>
                      ) : null}
                      {zone.description ? (
                        <span className="break-words">{zone.description}</span>
                      ) : (
                        <span>Chưa có mô tả</span>
                      )}
                      {zone.centerAddress ? (
                        <span className="basis-full break-words">
                          Trung tâm: {zone.centerAddress}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    <ActionResultForm
                      action={updateDeliveryZoneStatusAction.bind(
                        null,
                        zone.id,
                        !zone.isActive,
                      )}
                      errorTitle="Không thể cập nhật khu vực giao hàng"
                    >
                      <SubmitButton
                        loadingText="Đang cập nhật..."
                        size="sm"
                        type="submit"
                        variant="outline"
                      >
                        {zone.isActive ? (
                          <PowerOff className="size-4" />
                        ) : (
                          <Power className="size-4" />
                        )}
                        {zone.isActive ? "Tắt" : "Bật"}
                      </SubmitButton>
                    </ActionResultForm>
                    <ConfirmDeleteDialog
                      action={deleteDeliveryZoneAction.bind(null, zone.id)}
                      description="Bạn chắc chắn muốn xoá khu vực giao hàng này? Hành động này có thể ảnh hưởng đến địa chỉ và đơn hàng liên quan."
                      loadingText="Đang xoá..."
                      trigger={
                        <Button size="sm" type="button" variant="outline">
                          <Trash2 className="size-4" />
                          Xoá
                        </Button>
                      }
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <DeliveryZoneForm
                  action={updateDeliveryZoneAction.bind(null, zone.id)}
                  zone={zone}
                />
              </CardContent>
            </Card>
          ))}

          {!zones.items.length ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
                  <MapPin className="size-6" />
                </div>
                <div className="font-medium">Chưa có khu vực giao hàng</div>
                <p className="max-w-md text-sm text-muted-foreground">
                  Tạo khu vực giao hàng đầu tiên để khách hàng có thể chọn địa chỉ phù hợp khi đặt món.
                </p>
              </CardContent>
            </Card>
          ) : null}
        </div>

        <AdminPagination
          itemLabel="khu vực"
          limit={zones.limit}
          page={zones.page}
          total={zones.total}
          totalPages={zones.totalPages}
        />
      </section>
    </div>
  );
}
