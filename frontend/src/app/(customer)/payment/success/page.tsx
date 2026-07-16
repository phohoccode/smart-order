import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getLabel, paymentStatusLabel } from "@/constants/labels";
import { getMyOrder } from "@/features/orders/api";
import { requireCustomerSession } from "@/lib/server-route-guards";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Thanh toán thành công",
  "Kết quả thanh toán chuyển khoản.",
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
    orderId
      ? `/payment/success?orderId=${encodeURIComponent(orderId)}`
      : "/payment/success",
  );

  const order = orderId ? await getMyOrder(orderId).catch(() => null) : null;

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description="SmartOrder đã ghi nhận kết quả thanh toán."
        icon={CheckCircle2}
        title="Thanh toán thành công"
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
            <div className="text-sm">
              <div className="text-muted-foreground">Tổng tiền</div>
              <div className="font-medium">
                {Number(order.totalAmount).toLocaleString("vi-VN")} VND
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className={buttonVariants()} href={`/orders/${order.id}`}>
                Xem đơn hàng
              </Link>
              <Link
                className={buttonVariants({ variant: "outline" })}
                href="/products"
              >
                Tiếp tục mua hàng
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
