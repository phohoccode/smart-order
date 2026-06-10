import { PageHeader } from "@/components/shared/page-header";
import { getMyOrder } from "@/features/orders/api";
import { OrderDetail } from "@/features/orders/order-ui";
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireCustomerSession(`/orders/${id}`);
  const order = await getMyOrder(id);
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Theo dõi đơn hàng và lịch sử xử lý."
        title={order.orderCode}
      />
      <OrderDetail order={order} />
    </div>
  );
}



