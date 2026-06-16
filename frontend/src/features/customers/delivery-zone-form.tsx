"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LocateFixed, Save, Send } from "lucide-react";

import { LoadingButton, SubmitButton } from "@/components/shared/loading-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { geocodeAddress } from "@/features/locations/api";
import type { ActionResult } from "@/lib/api-error";
import { appToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import type { DeliveryZone } from "./types";

export function DeliveryZoneForm({
  action,
  className,
  zone,
}: {
  action: (
    prevState: ActionResult | null,
    formData: FormData,
  ) => Promise<ActionResult>;
  className?: string;
  zone?: DeliveryZone;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(action, null);
  const fieldId = (name: string) => (zone ? `${name}-${zone.id}` : name);
  const [centerAddress, setCenterAddress] = useState(
    zone?.centerAddress ?? "",
  );
  const [latitude, setLatitude] = useState(zone?.latitude ?? "");
  const [longitude, setLongitude] = useState(zone?.longitude ?? "");
  const [isGeocoding, setIsGeocoding] = useState(false);

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      appToast.success(state.message || "Đã lưu khu vực giao hàng.");
      router.refresh();
      return;
    }

    appToast.error("Không thể lưu khu vực giao hàng", state.error);
  }, [router, state]);

  async function handleGeocode() {
    const address = centerAddress.trim();

    if (!address) {
      appToast.error("Vui lòng nhập địa chỉ trung tâm khu vực.");
      return;
    }

    setIsGeocoding(true);
    try {
      const result = await geocodeAddress(address);
      setLatitude(String(result.latitude));
      setLongitude(String(result.longitude));
      if (result.formattedAddress) {
        setCenterAddress(result.formattedAddress);
      }
      appToast.success("Đã lấy tọa độ thành công.");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Không tìm thấy tọa độ từ địa chỉ đã nhập.";
      appToast.error(message);
    } finally {
      setIsGeocoding(false);
    }
  }

  return (
    <form
      action={formAction}
      className={cn(
        "grid gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end",
        className,
      )}
    >
      <div className="space-y-2 xl:col-span-6 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("name")}>
          Tên khu vực
        </label>
        <Input
          id={fieldId("name")}
          name="name"
          placeholder="Ví dụ: Quận 1"
          required
          defaultValue={zone?.name ?? ""}
        />
      </div>

      <div className="space-y-2 xl:col-span-6 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("deliveryFee")}>
          Phí giao hàng
        </label>
        <Input
          id={fieldId("deliveryFee")}
          min="0"
          name="deliveryFee"
          placeholder="Ví dụ: 15000"
          required
          step="1000"
          type="number"
          defaultValue={zone?.deliveryFee ?? "0"}
        />
      </div>

      <div className="space-y-2 md:col-span-2 xl:col-span-6 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("description")}>
          Mô tả
        </label>
        <Textarea
          rows={3}
          className="min-h-11 xl:min-h-11"
          id={fieldId("description")}
          name="description"
          placeholder="Ghi chú phạm vi giao hàng"
          defaultValue={zone?.description ?? ""}
        />
      </div>

      <div className="flex min-h-11 items-center rounded-lg border bg-muted/30 px-3 xl:col-span-6 col-span-12">
        <label className="flex items-center gap-2 text-sm font-medium">
          <Checkbox name="isActive" defaultChecked={zone?.isActive ?? true} />
          Cho phép giao hàng tại khu vực này
        </label>
      </div>

      <div className="space-y-2 md:col-span-2 xl:col-span-8 col-span-12">
        <label
          className="text-sm font-medium"
          htmlFor={fieldId("centerAddress")}
        >
          Địa chỉ trung tâm khu vực
        </label>
        <Input
          id={fieldId("centerAddress")}
          name="centerAddress"
          onChange={(event) => setCenterAddress(event.target.value)}
          placeholder="Ví dụ: Hòa Tân, Châu Thành, Đồng Tháp"
          value={centerAddress}
        />
      </div>

      <div className="md:col-span-2 xl:col-span-4 col-span-12">
        <LoadingButton
          className="w-full"
          disabled={!centerAddress.trim()}
          loading={isGeocoding}
          loadingText="Đang lấy tọa độ..."
          onClick={() => void handleGeocode()}
          type="button"
          variant="outline"
        >
          <LocateFixed className="size-4" />
          Lấy tọa độ
        </LoadingButton>
      </div>

      <div className="space-y-2 xl:col-span-4 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("latitude")}>
          Vĩ độ
        </label>
        <Input
          id={fieldId("latitude")}
          max="90"
          min="-90"
          name="latitude"
          onChange={(event) => setLatitude(event.target.value)}
          placeholder="10.123456"
          step="any"
          type="number"
          value={latitude}
        />
      </div>

      <div className="space-y-2 xl:col-span-4 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("longitude")}>
          Kinh độ
        </label>
        <Input
          id={fieldId("longitude")}
          max="180"
          min="-180"
          name="longitude"
          onChange={(event) => setLongitude(event.target.value)}
          placeholder="105.123456"
          step="any"
          type="number"
          value={longitude}
        />
      </div>

      <div className="space-y-2 xl:col-span-4 col-span-12">
        <label className="text-sm font-medium" htmlFor={fieldId("radiusKm")}>
          Bán kính giao hàng (km)
        </label>
        <Input
          defaultValue={zone?.radiusKm ?? ""}
          id={fieldId("radiusKm")}
          min="0.01"
          name="radiusKm"
          placeholder="Ví dụ: 5"
          step="0.01"
          type="number"
        />
      </div>

      <p className="col-span-12 text-sm text-muted-foreground">
        Tọa độ và bán kính được dùng để tự động xác định khách có nằm trong khu
        vực giao hàng hay không.
      </p>

      <div className="flex justify-end col-span-12">
        <SubmitButton
          className="xl:w-auto w-full"
          loadingText={zone ? "Đang lưu..." : "Đang tạo..."}
          type="submit"
        >
          {zone ? <Save className="size-4" /> : <Send className="size-4" />}
          {zone ? "Lưu" : "Tạo"}
        </SubmitButton>
      </div>
    </form>
  );
}
