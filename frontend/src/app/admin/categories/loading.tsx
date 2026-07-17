import { Folders } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function CategoriesLoading() {
  return (
    <AdminListLoading
      columns={6}
      controls={3}
      description="Quản lý các danh mục sản phẩm trong thực đơn."
      icon={Folders}
      title="Danh mục"
    />
  );
}
