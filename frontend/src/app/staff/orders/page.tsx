import { AdminOrderFilterForm } from '@/components/admin/admin-filter-forms';
import { PageHeader } from '@/components/shared/page-header';
import { getOrders } from '@/features/orders/api';
import { OrderTable } from '@/features/orders/order-ui';

const statuses = ['', 'PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERING', 'COMPLETED', 'CANCELLED'];

export default async function OrdersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const orders = await getOrders(params.status);
  const basePath = '/staff/orders';

  return (
    <div className="space-y-6">
      <PageHeader description="Review, filter, and process orders." title="Đơn hàng" />
      <AdminOrderFilterForm initialStatus={params.status ?? ''} statuses={statuses} />
      <OrderTable orders={orders} basePath={basePath} showCustomer />
    </div>
  );
}
