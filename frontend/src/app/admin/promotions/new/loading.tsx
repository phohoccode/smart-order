import { BadgePercent } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewPromotionLoading() {
  return (
    <AdminFormLoading
      description="Thiết lập mã, giá trị và điều kiện áp dụng khuyến mãi."
      fieldsPerSection={[4, 4]}
      icon={BadgePercent}
      sidebarCards={2}
      title="Khuyến mãi mới"
    />
  );
}
