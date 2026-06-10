import { PageHeader } from "@/components/shared/page-header";
import { getMyOrders } from "@/features/orders/api";
import { OrderTable } from "@/features/orders/order-ui";
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function HistoryPage() {
  await requireCustomerSession('/history');
  const orders = await getMyOrders();
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description="Lịch sử mua hàng của bạn." title="Lịch sử" />
      <OrderTable orders={orders} basePath="/orders" />
    </div>
  );
}



