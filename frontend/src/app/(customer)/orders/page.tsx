import type { Metadata } from "next";
import { ClipboardList } from "lucide-react";

import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { getPaginatedMyOrders } from "@/features/orders/api";
import { OrderTable } from "@/features/orders/order-ui";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";
function parsePositiveInt(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : fallback;
}

export const metadata: Metadata = noIndexMetadata(
  "Đơn hàng của tôi",
  "Danh sách đơn hàng cá nhân yêu cầu đăng nhập.",
);

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireCustomerSession("/orders");
  const params = await searchParams;
  const page = parsePositiveInt(params.page, 1);
  const limit = parsePositiveInt(params.limit, 10);
  const orders = await getPaginatedMyOrders({ limit, page });

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Đơn hàng" }]}
      />
      <PageHeader
        description="Theo dõi và quản lý các đơn hàng cá nhân của bạn."
        icon={ClipboardList}
        title="Đơn hàng của tôi"
      />
      <OrderTable
        emptyText="Chưa có đơn hàng."
        orders={orders.items}
        basePath="/orders"
      />
      <CustomerPagination
        itemLabel="đơn hàng"
        limit={orders.meta.limit}
        limitOptions={[10, 20, 50]}
        page={orders.meta.page}
        total={orders.meta.total}
        totalPages={orders.meta.totalPages}
      />
    </div>
  );
}
