"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { io, type Socket } from "socket.io-client";
import { Banknote, CreditCard, QrCode, ReceiptText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  getLabel,
  getPaymentStatusToastMessage,
  paymentStatusLabel,
} from "@/constants/labels";
import type { Order } from "@/features/orders/types";
import type { PublicSystemSettings } from "@/features/settings/types";
import { API_BASE_URL } from "@/lib/api";
import { appToast } from "@/lib/toast";
import {
  confirmManualPaymentAction,
  createManualQrPaymentAction,
  createPayosPaymentAction,
  payCashAction,
} from "./actions";
import { getPaymentsByOrderClient } from "./client-api";
import { PaymentCheckoutButton } from "./payment-checkout-button";
import { PaymentCountdown } from "./payment-countdown";
import { PaymentQrCode } from "./payment-qr-code";
import type { Payment, PaymentRealtimePayload } from "./types";

function isManualQrPayment(payment: Payment) {
  return payment.method === "QR" && payment.provider === "MANUAL_QR";
}

function isPayosPayment(payment: Payment) {
  return payment.method === "PAYOS" && payment.provider === "PAYOS";
}

function isExpired(payment: Payment) {
  return Boolean(
    payment.expiredAt && new Date(payment.expiredAt).getTime() <= Date.now(),
  );
}

function updatePaymentList(
  payments: Payment[],
  event: PaymentRealtimePayload,
) {
  return payments.map((payment) =>
    payment.id === event.paymentId
      ? {
          ...payment,
          paidAt: event.paidAt,
          status: event.status,
          updatedAt: new Date().toISOString(),
        }
      : payment,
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
  const router = useRouter();
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const [currentOrder, setCurrentOrder] = useState(order);
  const [currentPayments, setCurrentPayments] = useState(payments);
  const [lastPaymentEvent, setLastPaymentEvent] =
    useState<PaymentRealtimePayload | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const successToastShownRef = useRef(false);
  const terminalStatusRef = useRef<string | null>(null);
  const successHref = `/payment/success?orderId=${encodeURIComponent(order.id)}`;

  const syncPayments = useCallback(async () => {
    if (!accessToken) return;
    const data = await getPaymentsByOrderClient({
      accessToken,
      orderId: order.id,
    });
    if (!data) return;

    setCurrentPayments(data);
    const paidPayment = data.find((payment) => payment.status === "PAID");
    const latestPayment = data[0];
    setCurrentOrder((current) => ({
      ...current,
      paymentStatus:
        paidPayment?.status ?? latestPayment?.status ?? current.paymentStatus,
    }));
  }, [accessToken, order.id]);

  const applyPaymentEvent = useCallback(
    (event: PaymentRealtimePayload) => {
      if (event.orderId !== order.id) return;

      setLastPaymentEvent(event);
      setCurrentOrder((current) => ({
        ...current,
        paymentMethod: current.paymentMethod ?? event.method,
        paymentStatus: event.status,
      }));
      setCurrentPayments((current) => updatePaymentList(current, event));
    },
    [order.id],
  );

  useEffect(() => {
    if (status !== "authenticated" || !accessToken) {
      socketRef.current?.disconnect();
      socketRef.current = null;
      return;
    }

    const socket = io(`${API_BASE_URL}/payments`, {
      auth: { token: accessToken },
      reconnection: true,
      reconnectionAttempts: 10,
      transports: ["websocket"],
    });

    socketRef.current = socket;

    const joinRoom = () => {
      socket.emit("payment.join", { orderId: order.id });
    };

    const handleReconnect = () => {
      joinRoom();
      void syncPayments();
    };

    const handlePaymentUpdated = (event: PaymentRealtimePayload) => {
      applyPaymentEvent(event);

      if (
        ["CANCELLED", "FAILED", "REFUNDED"].includes(event.status) &&
        terminalStatusRef.current !== event.status
      ) {
        terminalStatusRef.current = event.status;
        appToast.warning(getPaymentStatusToastMessage(event.status));
      }
    };

    const handlePaymentPaid = (event: PaymentRealtimePayload) => {
      applyPaymentEvent(event);
      if (successToastShownRef.current) return;

      successToastShownRef.current = true;
      appToast.success(getPaymentStatusToastMessage("PAID"));
      if (!allowCash) {
        router.push(successHref);
      }
    };

    socket.on("connect", joinRoom);
    socket.io.on("reconnect", handleReconnect);
    socket.on("payment.updated", handlePaymentUpdated);
    socket.on("payment.paid", handlePaymentPaid);

    return () => {
      socket.off("connect", joinRoom);
      socket.io.off("reconnect", handleReconnect);
      socket.off("payment.updated", handlePaymentUpdated);
      socket.off("payment.paid", handlePaymentPaid);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [
    accessToken,
    allowCash,
    applyPaymentEvent,
    order.id,
    router,
    status,
    successHref,
    syncPayments,
  ]);

  const latestManualQrPayment = currentPayments.find(isManualQrPayment);
  const latestPayosPayment = currentPayments.find(isPayosPayment);
  const latestTransferPayment =
    currentOrder.paymentMethod === "PAYOS"
      ? latestPayosPayment
      : latestManualQrPayment;
  const paidPayment = currentPayments.find((payment) => payment.status === "PAID");
  const paidAt = paidPayment?.paidAt ?? lastPaymentEvent?.paidAt ?? null;
  const isPaid = currentOrder.paymentStatus === "PAID" || Boolean(paidPayment);
  const total = Number(currentOrder.totalAmount);
  const qrEnabled = settings?.qrPaymentEnabled ?? true;
  const cashEnabled = settings?.cashPaymentEnabled ?? true;
  const payosEnabled = settings?.payosPaymentEnabled ?? false;
  const isTransferOrder =
    currentOrder.paymentMethod === "QR" || currentOrder.paymentMethod === "PAYOS";
  const transferEnabled =
    currentOrder.paymentMethod === "PAYOS" ? payosEnabled : qrEnabled;
  const createPaymentAction =
    currentOrder.paymentMethod === "PAYOS"
      ? createPayosPaymentAction
      : createManualQrPaymentAction;
  const hasExpiredPayment =
    latestTransferPayment?.status === "CANCELLED" ||
    (latestTransferPayment ? isExpired(latestTransferPayment) : false);
  const canCreateNewPayment =
    isTransferOrder &&
    !isPaid &&
    latestTransferPayment &&
    (hasExpiredPayment ||
      latestTransferPayment.status === "FAILED" ||
      latestTransferPayment.status === "REFUNDED");
  const canCreateInitialPayment =
    isTransferOrder && !isPaid && !latestTransferPayment;
  const transferDisabledReason = !isTransferOrder
    ? "Đơn hàng này không sử dụng thanh toán chuyển khoản."
    : !transferEnabled
      ? "Thanh toán chuyển khoản hiện đang tạm tắt."
      : null;
  const showCreatePaymentForm =
    !transferDisabledReason &&
    (canCreateInitialPayment || canCreateNewPayment);

  const syncAfterAction = useCallback(() => {
    void syncPayments();
  }, [syncPayments]);

  const paymentStatus = useMemo(
    () => getLabel(paymentStatusLabel, currentOrder.paymentStatus),
    [currentOrder.paymentStatus],
  );

  return (
    <div className={allowCash ? "grid gap-6 lg:grid-cols-[1fr_360px]" : ""}>
      <section className="space-y-4 rounded-lg border p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <ReceiptText className="size-4" />
              Đơn hàng
            </div>
            <div className="text-lg font-semibold">{currentOrder.orderCode}</div>
          </div>
          <StatusBadge
            tone={currentOrder.paymentStatus === "PAID" ? "success" : "warning"}
          >
            {paymentStatus}
          </StatusBadge>
        </div>
        <div className="flex items-center gap-2 text-2xl font-semibold">
          <CreditCard className="size-6 text-primary" />
          {total.toLocaleString("vi-VN")} VND
        </div>
        {isPaid ? (
          <div className="rounded-lg border p-4 text-sm text-emerald-700">
            Thanh toán hoàn tất
            {paidAt ? ` lúc ${new Date(paidAt).toLocaleString("vi-VN")}.` : "."}
          </div>
        ) : null}
        {transferDisabledReason ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            {transferDisabledReason}
          </div>
        ) : latestTransferPayment ? (
          <div className="space-y-4">
            {latestTransferPayment.qrCode &&
            latestTransferPayment.status === "PENDING" &&
            !isExpired(latestTransferPayment) ? (
              <PaymentQrCode value={latestTransferPayment.qrCode} />
            ) : null}
            {isManualQrPayment(latestTransferPayment) ? (
              <div className="space-y-2 rounded-lg border bg-muted/40 p-4 text-sm">
                <div className="font-medium">Thông tin chuyển khoản</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <div>
                    <div className="text-muted-foreground">Ngân hàng</div>
                    <div className="font-medium">
                      {latestTransferPayment.manualQr?.bankCode || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Số tài khoản</div>
                    <div className="font-medium">
                      {latestTransferPayment.manualQr?.accountNumber || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Chủ tài khoản</div>
                    <div className="font-medium">
                      {latestTransferPayment.manualQr?.accountName || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Số tiền</div>
                    <div className="font-medium">
                      {Number(
                        latestTransferPayment.manualQr?.amount ??
                          latestTransferPayment.amount,
                      ).toLocaleString("vi-VN")}{" "}
                      VND
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">
                    Nội dung chuyển khoản
                  </div>
                  <div className="font-medium">
                    {latestTransferPayment.manualQr?.transferContent || "-"}
                  </div>
                </div>
                <div className="text-muted-foreground">
                  Sau khi chuyển khoản, đơn hàng sẽ chờ nhân viên xác nhận.
                </div>
              </div>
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
            {isPayosPayment(latestTransferPayment) ? (
              <PaymentCheckoutButton payment={latestTransferPayment} />
            ) : null}
          </div>
        ) : null}
        {showCreatePaymentForm ? (
          <ActionResultForm
            action={createPaymentAction.bind(null, currentOrder.id)}
            errorTitle="Không thể tạo liên kết thanh toán"
            onSuccess={syncAfterAction}
            refreshOnSuccess={false}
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
          {latestManualQrPayment?.status === "PENDING" ? (
            <ActionResultForm
              action={confirmManualPaymentAction.bind(
                null,
                latestManualQrPayment.id,
              )}
              className="space-y-3"
              errorTitle="Không thể xác nhận chuyển khoản"
              onSuccess={syncAfterAction}
              refreshOnSuccess={false}
            >
              <div className="flex items-center gap-2 font-semibold">
                <QrCode className="size-4 text-primary" />
                Chuyển khoản QR thủ công
              </div>
              <div className="text-sm text-muted-foreground">
                Chỉ xác nhận sau khi đã đối soát giao dịch ngân hàng.
              </div>
              <SubmitButton
                className="w-full"
                loadingText="Đang xác nhận..."
                type="submit"
              >
                Xác nhận đã chuyển khoản
              </SubmitButton>
            </ActionResultForm>
          ) : null}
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
              action={payCashAction.bind(null, currentOrder.id)}
              className="space-y-3"
              errorTitle="Không thể xác nhận thanh toán"
              onSuccess={syncAfterAction}
              refreshOnSuccess={false}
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
