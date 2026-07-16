import { AdminOrderFilterForm } from "@/components/admin/admin-filter-forms";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { orderStatusLabel } from "@/constants/labels";
import { getPaginatedOrders } from "@/features/orders/api";
import { OrderRealtimeList } from "@/features/orders/order-realtime";
import { parsePositiveInt } from "@/lib/search-params";
import { hasStaffPermission } from "@/lib/staff-permissions";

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

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!(await hasStaffPermission("orders:manage"))) {
    return <ForbiddenState />;
  }

  const params = await searchParams;
  const page = parsePositiveInt(params.page, 1);
  const limit = parsePositiveInt(params.limit, 10);
  const orders = await getPaginatedOrders({
    limit,
    page,
    search: params.search,
    status: params.status,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Theo dõi, lọc và xử lý đơn hàng tại cửa hàng."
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
        basePath="/staff/orders"
        limitOptions={[10, 20, 50]}
        mode="staff"
        query={{
          limit,
          page,
          search: params.search,
          status: params.status,
        }}
        showCustomer
      />
    </div>
  );
}
