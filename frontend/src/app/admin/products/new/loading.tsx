import { PackagePlus } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewProductLoading() {
  return (
    <AdminFormLoading
      description="Thêm sản phẩm mới vào thực đơn."
      fieldsPerSection={[4, 2, 1]}
      icon={PackagePlus}
      sidebarCards={3}
      title="Sản phẩm mới"
    />
  );
}
