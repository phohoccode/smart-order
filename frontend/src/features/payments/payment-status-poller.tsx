"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { API_BASE_URL } from "@/lib/api";
import { appToast } from "@/lib/toast";
import type { Payment } from "./types";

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
  const lastTerminalStatusRef = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || !session?.accessToken) return;

    const poll = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/payments/order/${orderId}`, {
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
          },
        });
        if (!response.ok) return;

        const payload = (await response.json()) as
          | Payment[]
          | { data?: Payment[] };
        const payments = Array.isArray(payload) ? payload : (payload.data ?? []);
        const paidPayment = payments.find((payment) => payment.status === "PAID");

        if (paidPayment && !hasRedirectedRef.current) {
          hasRedirectedRef.current = true;
          appToast.success("Thanh toán thành công");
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
          appToast.warning(
            latestPayment.status === "CANCELLED"
              ? "Liên kết thanh toán đã hết hạn."
              : "Thanh toán chưa hoàn tất.",
          );
          router.refresh();
        }
      } catch {
        appToast.warning("Không thể cập nhật trạng thái thanh toán.");
      }
    };

    const intervalId = window.setInterval(() => {
      void poll();
    }, 7000);

    void poll();

    return () => window.clearInterval(intervalId);
  }, [enabled, orderId, router, session?.accessToken, successHref]);

  return null;
}
