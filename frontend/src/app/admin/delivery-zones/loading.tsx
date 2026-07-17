import { MapPin } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function DeliveryZonesLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={2}
      description="Quản lý khu vực giao hàng và phí giao hàng."
      icon={MapPin}
      minWidth={960}
      title="Khu vực giao hàng"
    />
  );
}
