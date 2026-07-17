import { UserRound } from "lucide-react";
import { AdminDetailLoading } from "@/components/admin/layout";

export default function CustomerDetailLoading() {
  return (
    <AdminDetailLoading
      description="Xem hồ sơ, địa chỉ và lịch sử đơn hàng của khách hàng."
      icon={UserRound}
      sections={4}
      title="Chi tiết khách hàng"
    />
  );
}
