import { BadgePercent } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditPromotionLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật giá trị và điều kiện khuyến mãi."
      fieldsPerSection={[4, 4]}
      icon={BadgePercent}
      sidebarCards={2}
      title="Sửa khuyến mãi"
    />
  );
}
