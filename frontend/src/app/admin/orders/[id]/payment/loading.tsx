import { CreditCard } from "lucide-react";
import { AdminDetailLoading } from "@/components/admin/layout";

export default function OrderPaymentLoading() {
  return (
    <AdminDetailLoading
      description="Kiểm tra và xác nhận thanh toán của đơn hàng."
      icon={CreditCard}
      sections={3}
      title="Thanh toán đơn hàng"
    />
  );
}
