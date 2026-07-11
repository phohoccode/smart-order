import { ShoppingCart } from "lucide-react";
import { AdminOrderFilterForm } from "@/components/admin/admin-filter-forms";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { orderStatusLabel } from "@/constants/labels";
import { getPaginatedOrders } from "@/features/orders/api";
import { OrderRealtimeList } from "@/features/orders/order-realtime";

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
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 10) || 10;
  const orders = await getPaginatedOrders({
    limit,
    page,
    search: params.search,
    status: params.status,
  });
  const basePath = "/admin/orders";

  return (
    <AdminPage>
      <AdminPageHeader
        description="Xem, lọc và xử lý đơn hàng."
        icon={ShoppingCart}
        title="Đơn hàng"
      />
      <AdminOrderFilterForm
        initialSearch={params.search ?? ""}
        initialStatus={params.status ?? ""}
        statusLabels={orderStatusLabel}
        statuses={statuses}
      />
      <OrderRealtimeList
        initialOrders={orders}
        basePath={basePath}
        limitOptions={[5, 10, 20, 50]}
        mode="admin"
        query={{
          limit,
          page,
          search: params.search,
          status: params.status,
        }}
        showCustomer
      />
    </AdminPage>
  );
}
