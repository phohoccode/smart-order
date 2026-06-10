import { SubmitButton } from '@/components/shared/loading-button';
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
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select className="h-11 w-52 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={params.status ?? ''} name="status">
          {statuses.map((status) => <option key={status || 'ALL'} value={status}>{status || 'All statuses'}</option>)}
        </select>
        <SubmitButton loadingText="Đang lọc..." type="submit">Lọc</SubmitButton>
      </form>
      <OrderTable orders={orders} basePath={basePath} showCustomer />
    </div>
  );
}
