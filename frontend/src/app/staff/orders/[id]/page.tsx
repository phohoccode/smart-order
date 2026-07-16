import { ForbiddenState } from '@/components/shared/forbidden-state';
import { PageHeader } from '@/components/shared/page-header';
import { getOrder } from '@/features/orders/api';
import { OrderRealtimeDetail } from '@/features/orders/order-realtime';
import { hasStaffPermission } from '@/lib/staff-permissions';

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await hasStaffPermission('orders:manage'))) {
    return <ForbiddenState />;
  }

  const { id } = await params;
  const order = await getOrder(id);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xử lý trạng thái đơn hàng và món trong đơn."
        title={order.orderCode}
      />
      <OrderRealtimeDetail initialOrder={order} mode="staff" staffMode />
    </div>
  );
}
