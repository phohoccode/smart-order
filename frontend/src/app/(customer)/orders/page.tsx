import { PageHeader } from "@/components/shared/page-header";
import { getMyOrders } from "@/features/orders/api";
import { OrderTable } from "@/features/orders/order-ui";
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function OrderPage() {
  await requireCustomerSession('/orders');
  const orders = await getMyOrders();
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Theo dõi các đơn hàng đang xử lý và gần đây."
        title="Đơn hàng"
      />
      <OrderTable orders={orders} basePath="/orders" />
    </div>
  );
}



