import { ShoppingCart } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function OrdersLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={3}
      description="Theo dõi và xử lý đơn hàng trong hệ thống."
      hasAction={false}
      icon={ShoppingCart}
      minWidth={900}
      title="Đơn hàng"
    />
  );
}
