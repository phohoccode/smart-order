"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { appToast } from "@/lib/toast";
import type { CheckoutActionResult } from "./actions";

const initialState: CheckoutActionResult | null = null;

export function CheckoutOrderForm({
  action,
  children,
  className,
  idempotencyKey,
}: {
  action: (
    prevState: CheckoutActionResult | null,
    formData: FormData,
  ) => Promise<CheckoutActionResult>;
  children: ReactNode;
  className?: string;
  idempotencyKey: string;
}) {
  const router = useRouter();
  const handledOrderIdRef = useRef<string | null>(null);
  const [state, formAction] = useActionState(action, initialState);

  useEffect(() => {
    if (!state?.success) return;
    if (handledOrderIdRef.current === state.orderId) return;

    handledOrderIdRef.current = state.orderId;
    window.dispatchEvent(
      new CustomEvent("smartorder:cart-updated", {
        detail: { itemCount: 0, cartItemCount: 0, cartTotalQuantity: 0 },
      }),
    );
    appToast.success(state.message ?? "Đặt hàng thành công.");
    router.push(state.redirectTo);
  }, [router, state]);

  useEffect(() => {
    if (!state || state.success) return;

    appToast.error("Không thể đặt hàng", state.error);
  }, [state]);

  return (
    <form action={formAction} className={className}>
      <input name="idempotencyKey" type="hidden" value={idempotencyKey} />
      {children}
    </form>
  );
}
