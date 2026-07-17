import { Package } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditProductLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật thông tin, giá, tồn kho và hình ảnh sản phẩm."
      fieldsPerSection={[4, 2, 1]}
      icon={Package}
      sidebarCards={3}
      title="Sửa sản phẩm"
    />
  );
}
