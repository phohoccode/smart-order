import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { getOrder } from "@/features/orders/api";
import { OrderRealtimeDetail } from "@/features/orders/order-realtime";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrder(id);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Xử lý trạng thái đơn hàng và món trong đơn."
        title={order.orderCode}
      />
      <OrderRealtimeDetail initialOrder={order} mode="admin" staffMode />
    </AdminPage>
  );
}
