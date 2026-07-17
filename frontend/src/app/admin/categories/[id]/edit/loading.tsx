import { FolderPen } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditCategoryLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật tên, slug, mô tả và trạng thái danh mục."
      fields={3}
      icon={FolderPen}
      sidebarCards={2}
      title="Sửa danh mục"
    />
  );
}
