import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { getOrder } from "@/features/orders/api";
import { OrderDetail } from "@/features/orders/order-ui";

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
      <OrderDetail order={order} staffMode />
    </AdminPage>
  );
}
