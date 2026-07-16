"use client";

import { useActionState, useRef, useState } from "react";
import { LocateFixed, Loader2 } from "lucide-react";

import { SubmitButton } from "@/components/shared/loading-button";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { reverseGeocodeLocation } from "@/features/locations/api";
import { useActionResultToast } from "@/hooks/use-action-result-toast";
import type { ActionResult } from "@/lib/api-error";
import { getErrorMessage } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

import type { CustomerAddress, DeliveryZone } from "./types";

function getCurrentPosition() {
  return new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      maximumAge: 30_000,
      timeout: 10_000,
    });
  });
}

function isGeolocationError(error: unknown): error is GeolocationPositionError {
  return Boolean(
    error &&
    typeof error === "object" &&
    "code" in error &&
    typeof (error as { code?: unknown }).code === "number",
  );
}

export function AddressForm({
  address,
  zones,
  action,
  disabled = false,
  disabledMessage,
}: {
  address?: CustomerAddress;
  zones?: DeliveryZone[] | null;
  action: (
    prevState: ActionResult | null,
    formData: FormData,
  ) => Promise<ActionResult>;
  disabled?: boolean;
  disabledMessage?: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const addressInputRef = useRef<HTMLInputElement>(null);
  const addressZoneAvailable =
    !address ||
    (address.isDeliveryZoneAvailable && address.deliveryZone.isActive);
  const [selectedDeliveryZoneId, setSelectedDeliveryZoneId] = useState(
    addressZoneAvailable ? (address?.deliveryZoneId ?? "") : "",
  );
  const [locating, setLocating] = useState(false);
  const [locationHint, setLocationHint] = useState<string | null>(null);
  const [zoneLocationHint, setZoneLocationHint] = useState<string | null>(null);
  const safeZones = Array.isArray(zones) ? zones : [];
  const formDisabled = disabled || !safeZones.length;
  const missingDeliveryZone = !selectedDeliveryZoneId;
  useActionResultToast(state, {
    errorTitle: "Không thể lưu địa chỉ",
    successMessage: "Đã lưu địa chỉ giao hàng.",
  });

  async function handleUseCurrentLocation() {
    if (formDisabled || locating) return;

    if (!("geolocation" in navigator)) {
      appToast.error("Trình duyệt không hỗ trợ lấy vị trí.");
      return;
    }

    try {
      setLocating(true);
      setLocationHint(null);
      setZoneLocationHint(null);
      const position = await getCurrentPosition();
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const result = await reverseGeocodeLocation({ latitude, longitude });

      if (addressInputRef.current) {
        addressInputRef.current.value = result.formattedAddress;
        addressInputRef.current.dispatchEvent(
          new Event("input", { bubbles: true }),
        );
      }

      const details = [result.ward, result.district, result.province]
        .filter(Boolean)
        .join(" • ");
      setLocationHint(details || result.formattedAddress);

      if (result.matchedDeliveryZone) {
        setSelectedDeliveryZoneId(result.matchedDeliveryZone.id);
        setZoneLocationHint(
          "Đã tự chọn khu vực giao hàng dựa trên vị trí hiện tại.",
        );
        appToast.success("Đã lấy vị trí và chọn khu vực giao hàng phù hợp.");
        return;
      }

      setSelectedDeliveryZoneId("");
      setZoneLocationHint(
        "Vui lòng chọn khu vực giao hàng thủ công nếu phù hợp.",
      );
      appToast.warning(
        "Đã lấy địa chỉ, nhưng vị trí này chưa nằm trong khu vực giao hàng đang hỗ trợ.",
      );
    } catch (error) {
      if (isGeolocationError(error)) {
        if (error.code === 1) {
          appToast.error(
            "Bạn cần cho phép quyền vị trí để sử dụng chức năng này.",
          );
          return;
        }

        appToast.error("Không thể lấy vị trí hiện tại. Vui lòng thử lại.");
        return;
      }

      appToast.error(getErrorMessage(error));
    } finally {
      setLocating(false);
    }
  }

  return (
    <form
      action={formAction}
      className="grid gap-4 rounded-lg border p-4 lg:grid-cols-3"
    >
      {disabledMessage ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 lg:col-span-2">
          {disabledMessage}
        </div>
      ) : null}
      {!safeZones.length ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 lg:col-span-3">
          Hiện chưa có khu vực giao hàng nào đang hoạt động. Vui lòng quay lại
          sau hoặc liên hệ cửa hàng.
        </div>
      ) : null}
      {address && !addressZoneAvailable ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 lg:col-span-3">
          <div className="font-medium">
            Khu vực giao hàng của địa chỉ này đã ngừng hoạt động.
          </div>
          <div>
            Vui lòng chọn khu vực giao hàng khác trước khi cập nhật địa chỉ.
          </div>
        </div>
      ) : null}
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
          disabled={formDisabled}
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
          disabled={formDisabled}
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
          id={address ? `deliveryZoneId-${address.id}` : "deliveryZoneId"}
          name="deliveryZoneId"
          onChange={(event) => {
            setSelectedDeliveryZoneId(event.target.value);
            setZoneLocationHint(null);
          }}
          required
          disabled={formDisabled}
          value={selectedDeliveryZoneId}
        >
          <option value="">Chọn khu vực giao hàng</option>
          {safeZones.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {zone.name}
              {zone.deliveryFee === null
                ? " - Phí theo cài đặt"
                : ` - ${Number(zone.deliveryFee).toLocaleString()} VND`}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Khu vực này dùng để kiểm tra phạm vi giao hàng và tính phí giao hàng.
        </p>
        {zoneLocationHint ? (
          <p className="rounded-lg border bg-accent/50 px-3 py-2 text-xs text-muted-foreground">
            {zoneLocationHint}
          </p>
        ) : null}
        {missingDeliveryZone && safeZones.length ? (
          <p className="text-xs text-amber-700">
            Vui lòng chọn khu vực giao hàng hợp lệ trước khi lưu địa chỉ.
          </p>
        ) : null}
      </div>
      <div className="space-y-2 lg:col-span-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1 space-y-2">
            <label
              className="text-sm font-medium"
              htmlFor={address ? `addressLine-${address.id}` : "addressLine"}
            >
              Địa chỉ
            </label>
            <Input
              ref={addressInputRef}
              id={address ? `addressLine-${address.id}` : "addressLine"}
              name="addressLine"
              required
              defaultValue={address?.addressLine ?? ""}
              disabled={formDisabled}
            />
          </div>
          <Button
            className="h-11 shrink-0"
            disabled={formDisabled || locating}
            onClick={handleUseCurrentLocation}
            type="button"
            variant="outline"
          >
            {locating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <LocateFixed className="size-4" />
            )}
            {locating ? "Đang lấy vị trí..." : "Lấy vị trí hiện tại"}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Bạn có thể dùng vị trí hiện tại để điền địa chỉ nhanh hơn.
        </p>
        {locationHint ? (
          <p className="rounded-lg border bg-accent/50 px-3 py-2 text-xs text-muted-foreground">
            {locationHint}
          </p>
        ) : null}
      </div>

      <div className="space-y-2 lg:col-span-3">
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
          disabled={formDisabled}
        />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium lg:col-span-2">
        <Checkbox
          name="isDefault"
          defaultChecked={address?.isDefault ?? false}
          disabled={formDisabled}
        />
        Địa chỉ mặc định
      </label>
      <div className="flex justify-end lg:col-span-3">
        <SubmitButton
          disabled={formDisabled || missingDeliveryZone}
          loadingText={address ? "Đang cập nhật..." : "Đang thêm..."}
          type="submit"
        >
          {address ? "Cập nhật địa chỉ" : "Thêm địa chỉ"}
        </SubmitButton>
      </div>
    </form>
  );
}
