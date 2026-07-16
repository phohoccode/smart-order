"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { appToast } from "@/lib/toast";

type PaymentCountdownProps = {
  expiredAt: string | null;
  status: string;
};

function formatRemaining(milliseconds: number) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

export function PaymentCountdown({ expiredAt, status }: PaymentCountdownProps) {
  const expiresAtMs = useMemo(
    () => (expiredAt ? new Date(expiredAt).getTime() : null),
    [expiredAt],
  );
  const [now, setNow] = useState<number | null>(null);
  const notifiedRef = useRef(false);
  const remaining = expiresAtMs && now !== null ? expiresAtMs - now : null;
  const isExpired =
    Boolean(expiresAtMs) &&
    ((remaining !== null && remaining <= 0) || status === "CANCELLED");

  useEffect(() => {
    if (!expiresAtMs || status !== "PENDING") return;

    const initialTimeoutId = window.setTimeout(() => {
      setNow(Date.now());
    }, 0);
    const timeoutId = window.setTimeout(() => {
      setNow(Date.now());
    }, 1000);

    return () => {
      window.clearTimeout(initialTimeoutId);
      window.clearTimeout(timeoutId);
    };
  }, [expiresAtMs, now, status]);

  useEffect(() => {
    if (!isExpired || status !== "PENDING" || notifiedRef.current) return;

    notifiedRef.current = true;
    appToast.warning("Liên kết thanh toán đã hết hạn.");
  }, [isExpired, status]);

  if (!expiresAtMs) return null;

  if (isExpired) {
    return (
      <div className="text-sm text-amber-700">
        Liên kết thanh toán đã hết hạn.
      </div>
    );
  }

  if (status !== "PENDING") return null;

  if (remaining === null) {
    return (
      <div className="text-sm text-muted-foreground">
        Đang tính thời gian còn lại...
      </div>
    );
  }

  return (
    <div className="text-sm text-muted-foreground">
      Thời gian còn lại: {formatRemaining(remaining)}
    </div>
  );
}
