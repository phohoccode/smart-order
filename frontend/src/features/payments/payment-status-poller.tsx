"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { getPaymentStatusToastMessage } from "@/constants/labels";
import { appToast } from "@/lib/toast";
import { getPaymentsByOrderClient } from "./client-api";

type PaymentStatusPollerProps = {
  enabled: boolean;
  orderId: string;
  successHref: string;
};

export function PaymentStatusPoller({
  enabled,
  orderId,
  successHref,
}: PaymentStatusPollerProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const hasRedirectedRef = useRef(false);
  const inFlightRef = useRef(false);
  const lastTerminalStatusRef = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || !session?.accessToken) return;
    const accessToken = session.accessToken;
    const controller = new AbortController();

    const poll = async () => {
      if (inFlightRef.current || controller.signal.aborted) return;
      inFlightRef.current = true;

      try {
        const payments = await getPaymentsByOrderClient({
          accessToken,
          orderId,
          signal: controller.signal,
        });
        if (!payments) return;

        const paidPayment = payments.find(
          (payment) => payment.status === "PAID",
        );

        if (paidPayment && !hasRedirectedRef.current) {
          hasRedirectedRef.current = true;
          appToast.success(getPaymentStatusToastMessage("PAID"));
          router.push(successHref);
          return;
        }

        const latestPayment = payments[0];
        if (
          latestPayment &&
          ["CANCELLED", "FAILED", "REFUNDED"].includes(latestPayment.status) &&
          lastTerminalStatusRef.current !== latestPayment.status
        ) {
          lastTerminalStatusRef.current = latestPayment.status;
          appToast.warning(getPaymentStatusToastMessage(latestPayment.status));
          router.refresh();
        }
      } catch (error) {
        if (!isAbortError(error)) {
          appToast.warning("Không thể cập nhật trạng thái thanh toán.");
        }
      } finally {
        inFlightRef.current = false;
      }
    };

    const intervalId = window.setInterval(() => {
      void poll();
    }, 7000);

    void poll();

    return () => {
      controller.abort();
      window.clearInterval(intervalId);
    };
  }, [enabled, orderId, router, session?.accessToken, successHref]);

  return null;
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
