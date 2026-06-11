import { Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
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
import { getDeliveryZones, getMyAddresses } from "@/features/customers/api";
import { AddressForm } from "@/features/customers/address-form";
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function ProfileAddressesPage() {
  await requireCustomerSession('/profile/addresses');
  const [addresses, zones] = await Promise.all([
    getMyAddresses(),
    getDeliveryZones("true"),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Thêm địa chỉ giao hàng và chọn một địa chỉ mặc định để đặt hàng."
        title="Địa chỉ"
      />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Địa chỉ mới</h2>
        {zones.length ? (
          <AddressForm zones={zones} action={createAddressAction} />
        ) : (
          <div className="rounded-lg border p-6 text-sm text-muted-foreground">
            Chưa có khu vực giao hàng đang hoạt động.
          </div>
        )}
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Địa chỉ đã lưu</h2>
        <div className="space-y-3">
          {addresses.map((address) => (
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
                  <form action={setDefaultAddressAction.bind(null, address.id)}>
                    <SubmitButton
                      disabled={address.isDefault}
                      loadingText="Đang cập nhật..."
                      size="sm"
                      type="submit"
                      variant="outline"
                    >
                      Đặt mặc định
                    </SubmitButton>
                  </form>
                  <ConfirmDeleteDialog
                    action={deleteAddressAction.bind(null, address.id)}
                    description="Bạn có chắc chắn muốn xoá địa chỉ giao hàng này không?"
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
              <AddressForm
                address={address}
                zones={zones}
                action={updateAddressAction.bind(null, address.id)}
              />
            </div>
          ))}
          {!addresses.length ? (
            <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
              Chưa có địa chỉ.
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
