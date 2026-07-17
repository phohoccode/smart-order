import { MapPinned } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewDeliveryZoneLoading() {
  return (
    <AdminFormLoading
      description="Thiết lập phạm vi và phí cho khu vực giao hàng mới."
      fields={8}
      icon={MapPinned}
      sidebarCards={2}
      title="Tạo khu vực giao hàng"
    />
  );
}
