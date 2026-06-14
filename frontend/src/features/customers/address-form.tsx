import { SubmitButton } from "@/components/shared/loading-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { CustomerAddress, DeliveryZone } from "./types";

export function AddressForm({
  address,
  zones,
  action,
}: {
  address?: CustomerAddress;
  zones: DeliveryZone[];
  action: (formData: FormData) => Promise<void>;
}) {
  return (
    <form
      action={action}
      className="grid gap-4 rounded-lg border p-4 lg:grid-cols-2"
    >
      <div className="space-y-2">
        <label
          className="text-sm font-medium"
          htmlFor={address ? `receiverName-${address.id}` : "receiverName"}
        >
          Người nhận
        </label>
        <Input
          id={address ? `receiverName-${address.id}` : "receiverName"}
          name="receiverName"
          required
          defaultValue={address?.receiverName ?? ""}
        />
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-medium"
          htmlFor={address ? `phone-${address.id}` : "phone"}
        >
          Số điện thoại
        </label>
        <Input
          id={address ? `phone-${address.id}` : "phone"}
          name="phone"
          required
          defaultValue={address?.phone ?? ""}
        />
      </div>
      <div className="space-y-2 lg:col-span-2">
        <label
          className="text-sm font-medium"
          htmlFor={address ? `addressLine-${address.id}` : "addressLine"}
        >
          Địa chỉ
        </label>
        <Input
          id={address ? `addressLine-${address.id}` : "addressLine"}
          name="addressLine"
          required
          defaultValue={address?.addressLine ?? ""}
        />
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-medium"
          htmlFor={address ? `deliveryZoneId-${address.id}` : "deliveryZoneId"}
        >
          Khu vực giao hàng
        </label>
        <select
          className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
          defaultValue={address?.deliveryZoneId ?? zones[0]?.id ?? ""}
          id={address ? `deliveryZoneId-${address.id}` : "deliveryZoneId"}
          name="deliveryZoneId"
          required
        >
          {zones.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {zone.name} - {Number(zone.deliveryFee).toLocaleString()} VND
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label
          className="text-sm font-medium"
          htmlFor={address ? `note-${address.id}` : "note"}
        >
          Ghi chú
        </label>
        <Textarea
          id={address ? `note-${address.id}` : "note"}
          name="note"
          defaultValue={address?.note ?? ""}
        />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium lg:col-span-2">
        <Checkbox
          name="isDefault"
          defaultChecked={address?.isDefault ?? false}
        />
        Địa chỉ mặc định
      </label>
      <div className="flex justify-end lg:col-span-2">
        <SubmitButton
          disabled={!zones.length}
          loadingText={address ? "Đang cập nhật..." : "Đang thêm..."}
          type="submit"
        >
          {address ? "Cập nhật địa chỉ" : "Thêm địa chỉ"}
        </SubmitButton>
      </div>
    </form>
  );
}
