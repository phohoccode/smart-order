"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import type { ActionResult } from "@/lib/api-error";
import { notifyAuthExpiredIfNeeded } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

type ActionResultFormProps = {
  action: (formData: FormData) => Promise<ActionResult | void>;
  children: ReactNode;
  className?: string;
  errorTitle?: string;
  onSuccess?: (result: Extract<ActionResult, { success: true }>) => void | Promise<void>;
  refreshOnSuccess?: boolean;
  successRedirect?: string;
  successMessage?: string;
};

const initialState: ActionResult | null = null;

export function ActionResultForm({
  action,
  children,
  className,
  errorTitle,
  onSuccess,
  refreshOnSuccess = true,
  successRedirect,
  successMessage,
}: ActionResultFormProps) {
  const router = useRouter();
  const [state, formAction] = useActionState(
    async (_previousState: ActionResult | null, formData: FormData) => {
      const result = await action(formData);
      return result ?? { success: true };
    },
    initialState,
  );

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      if (state.message || successMessage) {
        appToast.success(
          state.message ?? successMessage ?? "Thao tác thành công.",
        );
      }
      void onSuccess?.(state);

      if (successRedirect) {
        router.replace(successRedirect);
        return;
      }

      if (refreshOnSuccess) router.refresh();
      return;
    }

    if (notifyAuthExpiredIfNeeded(state.statusCode, state.message)) return;

    if (errorTitle) {
      appToast.error(errorTitle, state.message);
    } else {
      appToast.error(state.message);
    }
  }, [
    errorTitle,
    onSuccess,
    refreshOnSuccess,
    router,
    state,
    successMessage,
    successRedirect,
  ]);

  return (
    <form action={formAction} className={className}>
      {children}
    </form>
  );
}
