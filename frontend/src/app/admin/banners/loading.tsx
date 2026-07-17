import { Images } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function BannersLoading() {
  return (
    <AdminListLoading
      columns={6}
      controls={0}
      description="Quản lý banner hiển thị ở trang chủ."
      icon={Images}
      title="Banner"
    />
  );
}
