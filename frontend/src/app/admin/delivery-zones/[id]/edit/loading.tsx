import { MapPinned } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditDeliveryZoneLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật phạm vi và phí giao hàng."
      fields={8}
      icon={MapPinned}
      sidebarCards={2}
      title="Sửa khu vực giao hàng"
    />
  );
}
