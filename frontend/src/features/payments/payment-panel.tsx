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
import type { Order, OrderRealtimePayload } from "@/features/orders/types";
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

type PaymentServerToClientEvents = {
  "payment.paid": (payload: PaymentRealtimePayload) => void;
  "payment.updated": (payload: PaymentRealtimePayload) => void;
};

type PaymentClientToServerEvents = {
  "payment.join": (payload: { orderId: string }) => void;
};

type OrderServerToClientEvents = {
  "order.status.changed": (payload: OrderRealtimePayload) => void;
  "order.updated": (payload: OrderRealtimePayload) => void;
};

type OrderClientToServerEvents = {
  "order.join": (payload: { room: string }) => void;
};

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
  let matched = false;
  const items = payments.map((payment) => {
    if (payment.id !== event.paymentId) return payment;
    matched = true;
    return {
      ...payment,
      amount: String(event.amount),
      paidAt: event.paidAt,
      status: event.paymentStatus,
      updatedAt: new Date().toISOString(),
    };
  });

  return { items, matched };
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
  const orderSocketRef =
    useRef<Socket<OrderServerToClientEvents, OrderClientToServerEvents> | null>(
      null,
    );
  const paymentSocketRef =
    useRef<
      Socket<PaymentServerToClientEvents, PaymentClientToServerEvents> | null
    >(null);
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
        paymentStatus: event.paymentStatus,
        status: event.orderStatus,
      }));
      setCurrentPayments((current) => {
        const next = updatePaymentList(current, event);
        if (!next.matched) void syncPayments();
        return next.items;
      });
    },
    [order.id, syncPayments],
  );

  const applyOrderEvent = useCallback(
    (event: OrderRealtimePayload) => {
      if (event.orderId !== order.id) return;

      setCurrentOrder((current) => ({
        ...current,
        paymentStatus: event.paymentStatus,
        status: event.status,
      }));

      if (event.paymentStatus === "PAID") {
        void syncPayments();
        if (!successToastShownRef.current) {
          successToastShownRef.current = true;
          appToast.success(getPaymentStatusToastMessage("PAID"));
          if (!allowCash) {
            router.push(successHref);
          }
        }
      }
    },
    [allowCash, order.id, router, successHref, syncPayments],
  );

  useEffect(() => {
    if (status !== "authenticated" || !accessToken) {
      paymentSocketRef.current?.disconnect();
      paymentSocketRef.current = null;
      orderSocketRef.current?.disconnect();
      orderSocketRef.current = null;
      return;
    }

    const paymentSocket: Socket<
      PaymentServerToClientEvents,
      PaymentClientToServerEvents
    > = io(
      `${API_BASE_URL}/payments`,
      {
        auth: { token: accessToken },
        reconnection: true,
        reconnectionAttempts: 10,
        transports: ["websocket"],
      },
    );
    const orderSocket: Socket<
      OrderServerToClientEvents,
      OrderClientToServerEvents
    > = io(
      `${API_BASE_URL}/orders`,
      {
        auth: { token: accessToken },
        reconnection: true,
        reconnectionAttempts: 10,
        transports: ["websocket"],
      },
    );

    paymentSocketRef.current = paymentSocket;
    orderSocketRef.current = orderSocket;

    const joinPaymentRoom = () => {
      paymentSocket.emit("payment.join", { orderId: order.id });
    };
    const joinOrderRoom = () => {
      orderSocket.emit("order.join", { room: `order:${order.id}` });
    };

    const handlePaymentReconnect = () => {
      joinPaymentRoom();
      void syncPayments();
    };
    const handleOrderReconnect = () => {
      joinOrderRoom();
      void syncPayments();
    };

    const handlePaymentUpdated = (event: PaymentRealtimePayload) => {
      applyPaymentEvent(event);

      if (
        ["CANCELLED", "FAILED", "REFUNDED"].includes(event.paymentStatus) &&
        terminalStatusRef.current !== event.paymentStatus
      ) {
        terminalStatusRef.current = event.paymentStatus;
        appToast.warning(getPaymentStatusToastMessage(event.paymentStatus));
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

    const handleOrderUpdated = (event: OrderRealtimePayload) => {
      applyOrderEvent(event);
    };

    paymentSocket.on("connect", joinPaymentRoom);
    paymentSocket.io.on("reconnect", handlePaymentReconnect);
    paymentSocket.on("payment.updated", handlePaymentUpdated);
    paymentSocket.on("payment.paid", handlePaymentPaid);

    orderSocket.on("connect", joinOrderRoom);
    orderSocket.io.on("reconnect", handleOrderReconnect);
    orderSocket.on("order.updated", handleOrderUpdated);
    orderSocket.on("order.status.changed", handleOrderUpdated);

    return () => {
      paymentSocket.off("connect", joinPaymentRoom);
      paymentSocket.io.off("reconnect", handlePaymentReconnect);
      paymentSocket.off("payment.updated", handlePaymentUpdated);
      paymentSocket.off("payment.paid", handlePaymentPaid);
      paymentSocket.disconnect();
      paymentSocketRef.current = null;

      orderSocket.off("connect", joinOrderRoom);
      orderSocket.io.off("reconnect", handleOrderReconnect);
      orderSocket.off("order.updated", handleOrderUpdated);
      orderSocket.off("order.status.changed", handleOrderUpdated);
      orderSocket.disconnect();
      orderSocketRef.current = null;
    };
  }, [
    accessToken,
    allowCash,
    applyOrderEvent,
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
            !isPaid &&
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
            {!isPaid && isPayosPayment(latestTransferPayment) ? (
              <PaymentCheckoutButton payment={latestTransferPayment} />
            ) : null}
          </div>
        ) : null}
        {showCreatePaymentForm ? (
          <ActionResultForm
            action={createPaymentAction.bind(null, currentOrder.id)}
            errorTitle="Không thể tạo liên kết thanh toán"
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
