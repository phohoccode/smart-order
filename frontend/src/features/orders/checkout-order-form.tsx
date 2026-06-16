"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import type { ActionResult } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

export function CheckoutOrderForm({
  action,
  children,
  className,
}: {
  action: (
    prevState: ActionResult<{ orderId: string }> | null,
    formData: FormData,
  ) => Promise<ActionResult<{ orderId: string }>>;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(action, null);

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      const orderId = state.data?.orderId;
      if (orderId) router.push(`/orders/${orderId}`);
      return;
    }

    appToast.error("Không thể đặt hàng", state.error);
  }, [router, state]);

  return (
    <form action={formAction} className={className}>
      {children}
    </form>
  );
}
