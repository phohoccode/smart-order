import { TicketPercent } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function PromotionsLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={0}
      description="Quản lý mã và điều kiện khuyến mãi."
      icon={TicketPercent}
      minWidth={960}
      title="Khuyến mãi"
    />
  );
}
