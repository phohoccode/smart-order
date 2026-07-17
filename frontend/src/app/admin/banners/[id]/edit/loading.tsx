import { Images } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditBannerLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật nội dung và hình ảnh banner."
      fields={5}
      icon={Images}
      sidebarCards={2}
      title="Sửa banner"
    />
  );
}
