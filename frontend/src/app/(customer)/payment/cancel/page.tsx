import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getLabel, paymentStatusLabel } from "@/constants/labels";
import { getMyOrder } from "@/features/orders/api";
import { getPaymentsByOrder } from "@/features/payments/api";
import { requireCustomerSession } from "@/lib/server-route-guards";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Thanh toán bị hủy",
  "Thanh toán chuyển khoản đã bị hủy hoặc chưa hoàn tất.",
);

export default async function PaymentCancelPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const orderIdParam = params.orderId;
  const orderId = Array.isArray(orderIdParam) ? orderIdParam[0] : orderIdParam;

  await requireCustomerSession(
    orderId
      ? `/payment/cancel?orderId=${encodeURIComponent(orderId)}`
      : "/payment/cancel",
  );

  const order = orderId ? await getMyOrder(orderId).catch(() => null) : null;
  const payments = order ? await getPaymentsByOrder(order.id).catch(() => []) : [];
  const latestPayment = payments[0];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="Thanh toán chưa hoàn tất. Bạn có thể quay lại trang thanh toán để thử lại."
        icon={XCircle}
        title="Thanh toán chưa hoàn tất"
      />
      <section className="space-y-4 rounded-lg border p-4 sm:p-5">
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
                <div className="text-muted-foreground">Tổng tiền</div>
                <div className="font-medium">
                  {Number(order.totalAmount).toLocaleString("vi-VN")} VND
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">
                  Trạng thái thanh toán
                </div>
                <div className="font-medium">
                  {getLabel(
                    paymentStatusLabel,
                    latestPayment?.status ?? order.paymentStatus,
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className={buttonVariants()} href={`/orders/${order.id}/payment`}>
                Thanh toán lại
              </Link>
              <Link
                className={buttonVariants({ variant: "outline" })}
                href={`/orders/${order.id}`}
              >
                Xem đơn hàng
              </Link>
            </div>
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
