import { Save, Send } from "lucide-react";

import { SubmitButton } from "@/components/shared/loading-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { DeliveryZone } from "./types";

export function DeliveryZoneForm({
  action,
  className,
  zone,
}: {
  action: (formData: FormData) => Promise<void>;
  className?: string;
  zone?: DeliveryZone;
}) {
  const fieldId = (name: string) => (zone ? `${name}-${zone.id}` : name);

  return (
    <form
      action={action}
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
