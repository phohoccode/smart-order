import type { Metadata } from "next";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { getMyOrder } from "@/features/orders/api";
import { getPaymentsByOrder } from "@/features/payments/api";
import { PaymentPanel } from "@/features/payments/payment-panel";
import { getPublicSettings } from "@/features/settings/api";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata(
  "Thanh toán đơn hàng",
  "Trang thanh toán đơn hàng cá nhân yêu cầu đăng nhập.",
);

export default async function OrderPaymentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireCustomerSession(`/orders/${id}/payment`);
  const [order, payments, settings] = await Promise.all([
    getMyOrder(id),
    getPaymentsByOrder(id),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Đơn hàng", href: "/orders" },
          {
            label: order.orderCode
              ? `#${order.orderCode}`
              : "Chi tiết đơn hàng",
            href: `/orders/${order.id}`,
          },
          { label: "Thanh toán" },
        ]}
      />
      <PageHeader
        description="Thanh toán bằng QR hoặc xem trạng thái thanh toán."
        title="Thanh toán"
      />
      <PaymentPanel order={order} payments={payments} settings={settings} />
    </div>
  );
}
