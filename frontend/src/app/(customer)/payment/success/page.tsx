import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getLabel, paymentStatusLabel } from "@/constants/labels";
import { getMyOrder } from "@/features/orders/api";
import { getPaymentsByOrder } from "@/features/payments/api";
import { requireCustomerSession } from "@/lib/server-route-guards";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Thanh toán thành công",
  "Kết quả thanh toán PayOS.",
);

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderIdParam = params.orderId;
  const orderId = Array.isArray(orderIdParam) ? orderIdParam[0] : orderIdParam;

  await requireCustomerSession(
    orderId ? `/payment/success?orderId=${encodeURIComponent(orderId)}` : "/payment/success",
  );

  const order = orderId ? await getMyOrder(orderId).catch(() => null) : null;
  const payments = order ? await getPaymentsByOrder(order.id).catch(() => []) : [];
  const latestPayment = payments[0];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="PayOS đã chuyển bạn về SmartOrder sau khi xử lý thanh toán."
        icon={CheckCircle2}
        title="Thanh toán thành công"
      />
      <section className="space-y-4 rounded-lg border p-5">
        {order ? (
          <>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm text-muted-foreground">Đơn hàng</div>
                <div className="text-lg font-semibold">#{order.orderCode}</div>
              </div>
              <StatusBadge
                tone={order.paymentStatus === "PAID" ? "success" : "warning"}
              >
                {getLabel(paymentStatusLabel, order.paymentStatus)}
              </StatusBadge>
            </div>
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <div className="text-muted-foreground">Mã giao dịch</div>
                <div className="font-medium">
                  {latestPayment?.transactionId ?? latestPayment?.paymentLinkId ?? "Chưa có"}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Số tiền</div>
                <div className="font-medium">
                  {Number(order.totalAmount).toLocaleString("vi-VN")} VND
                </div>
              </div>
            </div>
            <Link
              className={buttonVariants()}
              href={`/orders/${order.id}`}
            >
              Xem đơn hàng
            </Link>
          </>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Chưa thể xác định đơn hàng từ liên kết trả về.
            </p>
            <Link className={buttonVariants()} href="/orders">
              Xem đơn hàng của tôi
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
