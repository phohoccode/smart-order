import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getMyOrder } from "@/features/orders/api";
import { getPaymentsByOrder } from "@/features/payments/api";
import { PaymentPanel } from "@/features/payments/payment-panel";
import { getPublicSettings } from "@/features/settings/api";
import { requireCustomerSession } from "@/lib/server-route-guards";

import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Thanh toán đơn hàng",
  "Trang thanh toán cá nhân yêu cầu đăng nhập.",
);

export default async function CheckoutPaymentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderIdParam = params.orderId;
  const orderId = Array.isArray(orderIdParam) ? orderIdParam[0] : orderIdParam;
  const callbackUrl = orderId
    ? `/checkout/payment?orderId=${encodeURIComponent(orderId)}`
    : "/checkout/payment";

  await requireCustomerSession(callbackUrl);

  if (!orderId) {
    redirect("/orders");
  }

  const order = await getMyOrder(orderId).catch(() => null);

  if (!order) {
    redirect("/orders");
  }

  const [payments, settings] = await Promise.all([
    getPaymentsByOrder(order.id),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Giỏ hàng", href: "/cart" },
          { label: "Thanh toán", href: "/checkout" },
          {
            label: order.orderCode ? `#${order.orderCode}` : "Đơn hàng",
            href: `/orders/${order.id}`,
          },
          { label: "Thanh toán" },
        ]}
      />
      <PageHeader
        description="Xem lại thông tin đơn hàng và tiến hành thanh toán."
        title="Thanh toán đơn hàng"
      />
      <PaymentPanel order={order} payments={payments} settings={settings} />
      <div className="flex justify-end">
        <Link
          className={buttonVariants({ variant: "outline" })}
          href={`/orders/${order.id}`}
        >
          Xem đơn hàng
        </Link>
      </div>
    </div>
  );
}
