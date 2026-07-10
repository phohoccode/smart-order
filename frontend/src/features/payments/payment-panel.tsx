import { Banknote, CreditCard, QrCode, ReceiptText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { getLabel, paymentStatusLabel } from "@/constants/labels";
import type { Order } from "@/features/orders/types";
import type { PublicSystemSettings } from "@/features/settings/types";
import { createQrPaymentAction, payCashAction } from "./actions";
import { PaymentCheckoutButton } from "./payment-checkout-button";
import { PaymentCountdown } from "./payment-countdown";
import { PaymentQrCode } from "./payment-qr-code";
import { PaymentStatusPoller } from "./payment-status-poller";
import type { Payment } from "./types";

function isTransferPayment(payment: Payment) {
  return payment.method === "QR" || payment.method === "PAYOS";
}

function isExpired(payment: Payment) {
  return Boolean(
    payment.expiredAt && new Date(payment.expiredAt).getTime() <= Date.now(),
  );
}

export function PaymentPanel({
  order,
  payments,
  allowCash = false,
  settings,
}: {
  order: Order;
  payments: Payment[];
  allowCash?: boolean;
  settings?: PublicSystemSettings | null;
}) {
  const latestTransferPayment = payments.find(isTransferPayment);
  const paidPayment = payments.find((payment) => payment.status === "PAID");
  const total = Number(order.totalAmount);
  const qrEnabled = settings?.qrPaymentEnabled ?? true;
  const cashEnabled = settings?.cashPaymentEnabled ?? true;
  const payosEnabled = settings?.payosPaymentEnabled ?? false;
  const isTransferOrder =
    order.paymentMethod === "QR" || order.paymentMethod === "PAYOS";
  const transferEnabled =
    order.paymentMethod === "PAYOS" ? payosEnabled : qrEnabled;
  const hasExpiredPayment =
    latestTransferPayment?.status === "CANCELLED" ||
    (latestTransferPayment ? isExpired(latestTransferPayment) : false);
  const canCreateNewPayment =
    isTransferOrder &&
    !paidPayment &&
    latestTransferPayment &&
    (hasExpiredPayment ||
      latestTransferPayment.status === "FAILED" ||
      latestTransferPayment.status === "REFUNDED");
  const canCreateInitialPayment =
    isTransferOrder && !paidPayment && !latestTransferPayment;
  const transferDisabledReason = !isTransferOrder
    ? "Đơn hàng này không sử dụng thanh toán chuyển khoản."
    : !transferEnabled
      ? "Thanh toán chuyển khoản hiện đang tạm tắt."
      : null;
  const showCreatePaymentForm =
    !transferDisabledReason &&
    (canCreateInitialPayment || canCreateNewPayment);

  return (
    <div className={allowCash ? "grid gap-6 lg:grid-cols-[1fr_360px]" : ""}>
      <section className="space-y-4 rounded-lg border p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ReceiptText className="size-4" />
              Đơn hàng
            </div>
            <div className="text-lg font-semibold">{order.orderCode}</div>
          </div>
          <StatusBadge
            tone={order.paymentStatus === "PAID" ? "success" : "warning"}
          >
            {getLabel(paymentStatusLabel, order.paymentStatus)}
          </StatusBadge>
        </div>
        <div className="flex items-center gap-2 text-2xl font-semibold">
          <CreditCard className="size-6 text-primary" />
          {total.toLocaleString("vi-VN")} VND
        </div>
        {paidPayment ? (
          <div className="rounded-lg border p-4 text-sm text-emerald-700">
            Thanh toán hoàn tất
            {paidPayment.paidAt
              ? ` lúc ${new Date(paidPayment.paidAt).toLocaleString("vi-VN")}.`
              : "."}
          </div>
        ) : null}
        {transferDisabledReason ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            {transferDisabledReason}
          </div>
        ) : latestTransferPayment ? (
          <div className="space-y-4">
            <PaymentStatusPoller
              enabled={!allowCash && latestTransferPayment.status === "PENDING"}
              orderId={order.id}
              successHref={`/payment/success?orderId=${encodeURIComponent(order.id)}`}
            />
            {latestTransferPayment.qrCode &&
            latestTransferPayment.status === "PENDING" &&
            !isExpired(latestTransferPayment) ? (
              <PaymentQrCode value={latestTransferPayment.qrCode} />
            ) : null}
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>
                Trạng thái:{" "}
                {getLabel(paymentStatusLabel, latestTransferPayment.status)}
              </div>
              <PaymentCountdown
                expiredAt={latestTransferPayment.expiredAt}
                status={latestTransferPayment.status}
              />
              {latestTransferPayment.expiredAt ? (
                <div>
                  Hết hạn:{" "}
                  {new Date(latestTransferPayment.expiredAt).toLocaleString(
                    "vi-VN",
                  )}
                </div>
              ) : null}
            </div>
            <PaymentCheckoutButton payment={latestTransferPayment} />
          </div>
        ) : null}
        {showCreatePaymentForm ? (
          <ActionResultForm
            action={createQrPaymentAction.bind(null, order.id)}
            errorTitle="Không thể tạo liên kết thanh toán"
          >
            <SubmitButton loadingText="Đang tạo liên kết..." type="submit">
              <QrCode className="size-4" />
              {canCreateNewPayment
                ? "Tạo lại liên kết"
                : "Tạo liên kết thanh toán"}
            </SubmitButton>
          </ActionResultForm>
        ) : null}
      </section>
      {allowCash ? (
        <aside className="h-fit space-y-4 rounded-lg border p-4 sm:p-5">
          <div className="flex items-center gap-2 font-semibold">
            <Banknote className="size-4 text-primary" />
            Thanh toán tiền mặt
          </div>
          {!cashEnabled ? (
            <div className="text-sm text-muted-foreground">
              Thanh toán tiền mặt hiện đang tạm tắt.
            </div>
          ) : (
            <ActionResultForm
              action={payCashAction.bind(null, order.id)}
              className="space-y-3"
              errorTitle="Không thể xác nhận thanh toán"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="cashReceived">
                  Tiền khách đưa
                </label>
                <Input
                  id="cashReceived"
                  inputMode="numeric"
                  name="cashReceived"
                  pattern="[0-9]*"
                  required
                  type="text"
                />
              </div>
              <div className="text-sm text-muted-foreground">
                Tiền thừa được backend tính sau khi xác nhận.
              </div>
              <SubmitButton
                className="w-full"
                loadingText="Đang thanh toán..."
                type="submit"
              >
                <Banknote className="size-4" />
                Xác nhận thanh toán tiền mặt
              </SubmitButton>
            </ActionResultForm>
          )}
        </aside>
      ) : null}
    </div>
  );
}
