import type { Metadata } from "next";
import { MapPinned, Trash2 } from "lucide-react";

import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { SubmitButton } from "@/components/shared/loading-button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  createAddressAction,
  deleteAddressAction,
  setDefaultAddressAction,
  updateAddressAction,
} from "@/features/customers/actions";
import {
  getDeliveryZones,
  getPaginatedMyAddresses,
} from "@/features/customers/api";
import { AddressForm } from "@/features/customers/address-form";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";
function parsePositiveInt(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : fallback;
}

export const metadata: Metadata = noIndexMetadata(
  "Địa chỉ giao hàng",
  "Danh sách địa chỉ giao hàng cá nhân yêu cầu đăng nhập.",
);

export default async function ProfileAddressesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireCustomerSession("/profile/addresses");
  const params = await searchParams;
  const page = parsePositiveInt(params.page, 1);
  const limit = parsePositiveInt(params.limit, 5);
  const [addresses, zones] = await Promise.all([
    getPaginatedMyAddresses({ limit, page }),
    getDeliveryZones("true"),
  ]);
  const reachedAddressLimit = addresses.meta.total >= 10;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Hồ sơ", href: "/profile" },
          { label: "Địa chỉ" },
        ]}
      />
      <PageHeader
        description="Thêm địa chỉ giao hàng và chọn một địa chỉ mặc định để đặt hàng."
        icon={MapPinned}
        title="Địa chỉ"
      />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Địa chỉ mới</h2>
        {zones.length ? (
          <AddressForm
            zones={zones}
            action={createAddressAction}
            disabled={reachedAddressLimit}
            disabledMessage={
              reachedAddressLimit
                ? "Bạn đã đạt giới hạn 10 địa chỉ giao hàng. Vui lòng xoá địa chỉ không dùng trước khi thêm mới."
                : undefined
            }
          />
        ) : (
          <div className="rounded-lg border p-6 text-sm text-muted-foreground">
            Hiện chưa có khu vực giao hàng nào đang hoạt động. Vui lòng quay lại
            sau hoặc liên hệ cửa hàng.
          </div>
        )}
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Địa chỉ đã lưu</h2>
        <div className="space-y-3">
          {addresses.items.map((address) => (
            <div className="space-y-3 rounded-lg border p-4" key={address.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{address.receiverName}</span>
                    {address.isDefault ? (
                      <StatusBadge tone="success">Mặc định</StatusBadge>
                    ) : null}
                  </div>
                  <div className="text-muted-foreground">{address.phone}</div>
                  <div className="text-muted-foreground">
                    {address.addressLine}
                  </div>
                  <div>
                    {address.deliveryZone.name} -{" "}
                    {Number(address.deliveryZone.deliveryFee).toLocaleString()}{" "}
                    VND
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ActionResultForm
                    action={setDefaultAddressAction.bind(null, address.id)}
                    errorTitle="Không thể cập nhật địa chỉ"
                  >
                    <SubmitButton
                      disabled={address.isDefault}
                      loadingText="Đang cập nhật..."
                      size="sm"
                      type="submit"
                      variant="outline"
                    >
                      Đặt mặc định
                    </SubmitButton>
                  </ActionResultForm>
                  <ConfirmDeleteDialog
                    action={deleteAddressAction.bind(null, address.id)}
                    description="Bạn có chắc chắn muốn xóa địa chỉ giao hàng này không?"
                    loadingText="Đang xóa..."
                    trigger={
                      <Button size="sm" type="button" variant="outline">
                        <Trash2 className="size-4" />
                        Xóa
                      </Button>
                    }
                  />
                </div>
              </div>
              <AddressForm
                address={address}
                zones={zones}
                action={updateAddressAction.bind(null, address.id)}
              />
            </div>
          ))}
          {!addresses.items.length ? (
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
              Chưa có địa chỉ nào được lưu. Hãy thêm địa chỉ mới ở trên để tiện
              cho việc đặt hàng.
            </div>
          ) : null}
        </div>
        <CustomerPagination
          itemLabel="địa chỉ"
          limit={addresses.meta.limit}
          limitOptions={[5, 10, 20]}
          page={addresses.meta.page}
          total={addresses.meta.total}
          totalPages={addresses.meta.totalPages}
        />
      </section>
    </div>
  );
}
