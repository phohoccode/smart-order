"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { LocateFixed, Save, Send, Settings2, Trash2 } from "lucide-react";
import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminFormLayout,
  AdminFormMain,
  AdminGrid,
  AdminSidebarCard,
} from "@/components/admin/layout";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { LoadingButton, SubmitButton } from "@/components/shared/loading-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { geocodeAddress } from "@/features/locations/api";
import { useActionResultToast } from "@/hooks/use-action-result-toast";
import type { ActionResult } from "@/lib/api-error";
import { appToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import type { DeliveryZone } from "./types";

type DeliveryZoneAction = (
  prevState: ActionResult | null,
  formData: FormData,
) => Promise<ActionResult>;

function FieldLabel({
  children,
  htmlFor,
}: {
  children: string;
  htmlFor: string;
}) {
  return (
    <label className="text-sm font-medium" htmlFor={htmlFor}>
      {children}
    </label>
  );
}

function DeliveryZoneFields({
  centerAddress,
  fieldId,
  isGeocoding,
  latitude,
  longitude,
  onAddressChange,
  onGeocode,
  onLatitudeChange,
  onLongitudeChange,
  zone,
}: {
  centerAddress: string;
  fieldId: (name: string) => string;
  isGeocoding: boolean;
  latitude: string;
  longitude: string;
  onAddressChange: (value: string) => void;
  onGeocode: () => void;
  onLatitudeChange: (value: string) => void;
  onLongitudeChange: (value: string) => void;
  zone?: DeliveryZone;
}) {
  return (
    <>
      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("name")}>Tên khu vực</FieldLabel>
        <Input
          defaultValue={zone?.name ?? ""}
          id={fieldId("name")}
          name="name"
          placeholder="Ví dụ: Quận 1"
          required
        />
      </AdminFieldGroup>

      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("deliveryFee")}>Phí giao hàng</FieldLabel>
        <Input
          defaultValue={zone?.deliveryFee ?? ""}
          id={fieldId("deliveryFee")}
          min="0"
          name="deliveryFee"
          placeholder="Để trống dùng phí mặc định; nhập 0 để miễn phí"
          step="1000"
          type="number"
        />
      </AdminFieldGroup>

      <AdminFieldGroup className="md:col-span-2">
        <FieldLabel htmlFor={fieldId("description")}>Mô tả</FieldLabel>
        <Textarea
          className="min-h-28"
          defaultValue={zone?.description ?? ""}
          id={fieldId("description")}
          name="description"
          placeholder="Ghi chú phạm vi giao hàng"
        />
      </AdminFieldGroup>

      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("centerAddress")}>
          Địa chỉ trung tâm
        </FieldLabel>
        <Input
          id={fieldId("centerAddress")}
          name="centerAddress"
          onChange={(event) => onAddressChange(event.target.value)}
          placeholder="Ví dụ: Hòa Tân, Châu Thành, Đồng Tháp"
          value={centerAddress}
        />
      </AdminFieldGroup>

      <AdminFieldGroup className="justify-end">
        <span className="text-sm font-medium">Tọa độ</span>
        <LoadingButton
          className="w-full"
          disabled={!centerAddress.trim()}
          loading={isGeocoding}
          loadingText="Đang lấy tọa độ..."
          onClick={onGeocode}
          type="button"
          variant="outline"
        >
          <LocateFixed className="size-4" />
          Lấy tọa độ
        </LoadingButton>
      </AdminFieldGroup>

      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("latitude")}>Vĩ độ</FieldLabel>
        <Input
          id={fieldId("latitude")}
          max="90"
          min="-90"
          name="latitude"
          onChange={(event) => onLatitudeChange(event.target.value)}
          placeholder="10.123456"
          step="any"
          type="number"
          value={latitude}
        />
      </AdminFieldGroup>

      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("longitude")}>Kinh độ</FieldLabel>
        <Input
          id={fieldId("longitude")}
          max="180"
          min="-180"
          name="longitude"
          onChange={(event) => onLongitudeChange(event.target.value)}
          placeholder="105.123456"
          step="any"
          type="number"
          value={longitude}
        />
      </AdminFieldGroup>

      <AdminFieldGroup>
        <FieldLabel htmlFor={fieldId("radiusKm")}>
          Bán kính giao hàng (km)
        </FieldLabel>
        <Input
          defaultValue={zone?.radiusKm ?? ""}
          id={fieldId("radiusKm")}
          min="0.01"
          name="radiusKm"
          placeholder="Ví dụ: 5"
          step="0.01"
          type="number"
        />
      </AdminFieldGroup>

      <p className="md:col-span-2 text-sm text-muted-foreground">
        Tọa độ và bán kính được dùng để tự động xác định khách có nằm trong khu
        vực giao hàng hay không.
      </p>
    </>
  );
}

function DeliveryZonePublicationField({
  defaultChecked,
}: {
  defaultChecked: boolean;
}) {
  return (
    <label className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
      <Checkbox className="mt-0.5" defaultChecked={defaultChecked} name="isActive" />
      <span className="space-y-1">
        <span className="flex items-center gap-2 font-medium">
          <Settings2 className="size-4 text-primary" />
          Cho phép giao hàng
        </span>
        <span className="block text-xs text-muted-foreground">
          Khu vực đang bật sẽ được khách hàng chọn khi đặt hàng.
        </span>
      </span>
    </label>
  );
}

function DeliveryZoneSubmitButton({ zone }: { zone?: DeliveryZone }) {
  return (
    <SubmitButton
      className="w-full"
      loadingText={zone ? "Đang lưu..." : "Đang tạo..."}
      type="submit"
    >
      {zone ? <Save className="size-4" /> : <Send className="size-4" />}
      {zone ? "Lưu khu vực" : "Tạo khu vực"}
    </SubmitButton>
  );
}

export function DeliveryZoneForm({
  action,
  className,
  deleteAction,
  successRedirect,
  zone,
}: {
  action: DeliveryZoneAction;
  className?: string;
  deleteAction?: () => Promise<ActionResult | void>;
  successRedirect?: string;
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

  useActionResultToast(state, {
    errorTitle: "Không thể lưu khu vực giao hàng",
    refreshOnSuccess: !successRedirect,
    successMessage: "Đã lưu khu vực giao hàng.",
  });

  useEffect(() => {
    if (state?.success && successRedirect) {
      router.replace(successRedirect);
    }
  }, [router, state, successRedirect]);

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

  const fields = (
    <DeliveryZoneFields
      centerAddress={centerAddress}
      fieldId={fieldId}
      isGeocoding={isGeocoding}
      latitude={latitude}
      longitude={longitude}
      onAddressChange={setCenterAddress}
      onGeocode={() => void handleGeocode()}
      onLatitudeChange={setLatitude}
      onLongitudeChange={setLongitude}
      zone={zone}
    />
  );

  return (
    <form action={formAction} className={cn("space-y-6", className)}>
      <AdminFormLayout>
        <AdminFormMain>
          <AdminCard
            description="Thiết lập phạm vi, phí giao hàng và tọa độ phục vụ của khu vực."
            icon={LocateFixed}
            title="Thông tin khu vực"
          >
            <AdminGrid>{fields}</AdminGrid>
          </AdminCard>
        </AdminFormMain>

        <AdminSidebarCard>
          <AdminCard
            description="Chỉ các khu vực đang bật mới có thể được khách hàng lựa chọn."
            icon={Settings2}
            title="Xuất bản"
          >
            <DeliveryZonePublicationField
              defaultChecked={zone?.isActive ?? true}
            />
          </AdminCard>
          <AdminActionBar sticky>
            <Link
              className={buttonVariants({
                className: "w-full",
                variant: "outline",
              })}
              href="/admin/delivery-zones"
            >
              Huỷ
            </Link>
            {zone && deleteAction ? (
              <ConfirmDeleteDialog
                action={deleteAction}
                description="Bạn chắc chắn muốn xoá khu vực giao hàng này? Hành động này có thể ảnh hưởng đến địa chỉ và đơn hàng liên quan."
                loadingText="Đang xoá..."
                trigger={
                  <Button className="w-full" type="button" variant="outline">
                    <Trash2 className="size-4" />
                    Xoá
                  </Button>
                }
              />
            ) : null}
            <DeliveryZoneSubmitButton zone={zone} />
          </AdminActionBar>
        </AdminSidebarCard>
      </AdminFormLayout>
    </form>
  );
}
