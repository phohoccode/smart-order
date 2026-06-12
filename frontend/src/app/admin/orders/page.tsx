import { AdminOrderFilterForm } from "@/components/admin/admin-filter-forms";
import { PageHeader } from "@/components/shared/page-header";
import { orderStatusLabel } from "@/constants/labels";
import { getOrders } from "@/features/orders/api";
import { OrderTable } from "@/features/orders/order-ui";
import { ShoppingCart } from "lucide-react";

const statuses = [
  "",
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "DELIVERING",
  "COMPLETED",
  "CANCELLED",
];

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const orders = await getOrders(params.status);
  const basePath = "/admin/orders";

  return (
    <div className="space-y-6">
      <PageHeader
        icon={ShoppingCart}
        description="Xem, lọc và xử lý đơn hàng."
        title="Đơn hàng"
      />
      <AdminOrderFilterForm
        initialStatus={params.status ?? ""}
        statusLabels={orderStatusLabel}
        statuses={statuses}
      />
      <OrderTable orders={orders} basePath={basePath} showCustomer />
    </div>
  );
}
