import { PageHeader } from "@/components/shared/page-header";
import { getMyOrder } from "@/features/orders/api";
import { OrderDetail } from "@/features/orders/order-ui";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getMyOrder(id);
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Order tracking and timeline."
        title={order.orderCode}
      />
      <OrderDetail order={order} />
    </div>
  );
}
