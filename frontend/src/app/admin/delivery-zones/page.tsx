import Link from "next/link";
import { Edit, MapPin, Plus, Power, PowerOff, Trash2 } from "lucide-react";
import { AdminPagination } from "@/components/admin/admin-pagination";
import {
  AdminPage,
  AdminPageHeader,
  AdminTable,
} from "@/components/admin/layout";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  deleteDeliveryZoneAction,
  updateDeliveryZoneStatusAction,
} from "@/features/customers/actions";
import { getPaginatedDeliveryZones } from "@/features/customers/api";
import { DeliveryZoneToolbar } from "@/features/customers/delivery-zone-toolbar";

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
    active: params.active,
    limit: DELIVERY_ZONE_PAGE_LIMIT,
    page: requestedPage,
  });

  return (
    <AdminPage>
      <AdminPageHeader
        actions={
          <Link className={buttonVariants()} href="/admin/delivery-zones/new">
            <Plus className="size-4" />
            Tạo khu vực
          </Link>
        }
        description="Quản lý khu vực giao hàng và phí giao hàng."
        icon={MapPin}
        title="Khu vực giao hàng"
      />

      <DeliveryZoneToolbar initialActive={params.active ?? ""} />

      <AdminTable>
        <thead className="bg-muted/60 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Khu vực</th>
            <th className="px-4 py-3 font-medium">Địa chỉ trung tâm</th>
            <th className="px-4 py-3 font-medium">Phí giao hàng</th>
            <th className="px-4 py-3 font-medium">Bán kính</th>
            <th className="px-4 py-3 font-medium">Trạng thái</th>
            <th className="px-4 py-3 text-right font-medium">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {zones.items.map((zone) => (
            <tr className="border-t" key={zone.id}>
              <td className="px-4 py-3">
                <div className="font-medium">{zone.name}</div>
                <div className="line-clamp-1 text-xs text-muted-foreground">
                  {zone.description ?? "Chưa có mô tả"}
                </div>
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {zone.centerAddress ?? "-"}
              </td>
              <td className="px-4 py-3">
                {zone.deliveryFee === null
                  ? "Theo cài đặt mặc định"
                  : formatCurrency(zone.deliveryFee)}
              </td>
              <td className="px-4 py-3">
                {zone.radiusKm
                  ? `${Number(zone.radiusKm).toLocaleString("vi-VN")} km`
                  : "-"}
              </td>
              <td className="px-4 py-3">
                <StatusBadge tone={zone.isActive ? "success" : "neutral"}>
                  {zone.isActive ? "Đang bật" : "Đã tắt"}
                </StatusBadge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Link
                    className={buttonVariants({
                      size: "sm",
                      variant: "outline",
                    })}
                    href={`/admin/delivery-zones/${zone.id}/edit`}
                  >
                    <Edit className="size-4" />
                    Sửa
                  </Link>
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
              </td>
            </tr>
          ))}
          {!zones.items.length ? (
            <tr>
              <td
                className="px-4 py-10 text-center text-muted-foreground"
                colSpan={6}
              >
                Chưa có khu vực giao hàng.
              </td>
            </tr>
          ) : null}
        </tbody>
      </AdminTable>

      <AdminPagination
        itemLabel="khu vực"
        limit={zones.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={zones.meta.page}
        total={zones.meta.total}
        totalPages={zones.meta.totalPages}
      />
    </AdminPage>
  );
}
