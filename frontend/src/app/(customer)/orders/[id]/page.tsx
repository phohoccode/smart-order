import type { Metadata } from "next";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { getMyOrder } from "@/features/orders/api";
import { OrderRealtimeDetail } from "@/features/orders/order-realtime";
import { getPublicSettings } from "@/features/settings/api";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata("Chi tiết đơn hàng", "Chi tiết đơn hàng cá nhân yêu cầu đăng nhập.");

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireCustomerSession(`/orders/${id}`);
  const [order, settings] = await Promise.all([
    getMyOrder(id),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Đơn hàng", href: "/orders" },
          { label: order.orderCode ? `#${order.orderCode}` : "Chi tiết đơn hàng" },
        ]}
      />
      <PageHeader
        description="Theo dõi đơn hàng và lịch sử xử lý."
        title={order.orderCode}
      />
      <OrderRealtimeDetail
        customerCancelEnabled={settings?.customerCancelPendingEnabled ?? true}
        initialOrder={order}
        mode="customer"
      />
    </div>
  );
}
