import { PageHeader } from "@/components/shared/page-header";
import { getMyOrders } from "@/features/orders/api";
import { OrdersTable } from "@/features/orders/order-ui";

export default async function OrdersPage() {
  const orders = await getMyOrders();
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Track active and recent orders."
        title="Orders"
      />
      <OrdersTable orders={orders} basePath="/orders" />
    </div>
  );
}
