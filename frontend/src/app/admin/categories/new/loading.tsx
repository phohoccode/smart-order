import { FolderPlus } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewCategoryLoading() {
  return (
    <AdminFormLoading
      description="Tạo nhóm sản phẩm để phân loại thực đơn."
      fields={3}
      icon={FolderPlus}
      sidebarCards={2}
      title="Danh mục mới"
    />
  );
}
