"use client";

import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appToast } from "@/lib/toast";
import type { Payment } from "./types";

type PaymentCheckoutButtonProps = {
  payment: Pick<Payment, "checkoutUrl" | "expiredAt" | "status">;
};

function getExternalCheckoutUrl(checkoutUrl: string | null) {
  if (!checkoutUrl) return null;

  try {
    const url = new URL(checkoutUrl, window.location.origin);
    const isHttpUrl = url.protocol === "http:" || url.protocol === "https:";
    const isInternalUrl = url.origin === window.location.origin;

    return isHttpUrl && !isInternalUrl ? url.toString() : null;
  } catch {
    return null;
  }
}

export function PaymentCheckoutButton({ payment }: PaymentCheckoutButtonProps) {
  function handleOpenCheckout() {
    if (payment.status === "PAID") {
      appToast.info("Đơn hàng đã được thanh toán.");
      return;
    }

    if (
      payment.status === "CANCELLED" ||
      payment.status === "FAILED" ||
      payment.status === "REFUNDED" ||
      (payment.expiredAt && new Date(payment.expiredAt).getTime() <= Date.now())
    ) {
      appToast.warning("Liên kết thanh toán đã hết hạn.");
      return;
    }

    const checkoutUrl = getExternalCheckoutUrl(payment.checkoutUrl);
    if (!checkoutUrl) {
      appToast.warning("Không thể tạo liên kết thanh toán.");
      return;
    }

    const openedWindow = window.open(
      checkoutUrl,
      "_blank",
      "noopener,noreferrer",
    );
    if (!openedWindow) {
      window.location.href = checkoutUrl;
    }
  }

  return (
    <Button onClick={handleOpenCheckout} type="button" variant="outline">
      <ExternalLink className="size-4" />
      Mở liên kết thanh toán
    </Button>
  );
}
