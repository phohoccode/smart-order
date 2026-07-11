import type { Metadata } from "next";
import { ClipboardList } from "lucide-react";

import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { getPaginatedMyOrders } from "@/features/orders/api";
import { OrderRealtimeList } from "@/features/orders/order-realtime";
import { parsePositiveInt } from "@/lib/search-params";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";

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
      <OrderRealtimeList
        emptyText="Chưa có đơn hàng."
        initialOrders={orders}
        basePath="/orders"
        limitOptions={[10, 20, 50]}
        mode="customer"
        query={{ limit, page }}
      />
    </div>
  );
}
