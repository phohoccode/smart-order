import { Package } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function ProductsLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={4}
      description="Quản lý sản phẩm, tồn kho và trạng thái hiển thị."
      icon={Package}
      minWidth={960}
      title="Sản phẩm"
    />
  );
}
