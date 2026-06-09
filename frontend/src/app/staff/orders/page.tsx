import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { getOrders } from '@/features/orders/api';
import { OrdersTable } from '@/features/orders/order-ui';

const statuses = ['', 'PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERING', 'COMPLETED', 'CANCELLED'];

export default async function OrdersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const orders = await getOrders(params.status);
  const basePath = '/staff/orders';

  return (
    <div className="space-y-6">
      <PageHeader description="Review, filter, and process orders." title="Orders" />
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select className="h-10 w-52 rounded-md border bg-background px-3 text-sm" defaultValue={params.status ?? ''} name="status">
          {statuses.map((status) => <option key={status || 'ALL'} value={status}>{status || 'All statuses'}</option>)}
        </select>
        <Button type="submit">Filter</Button>
      </form>
      <OrdersTable orders={orders} basePath={basePath} showCustomer />
    </div>
  );
}