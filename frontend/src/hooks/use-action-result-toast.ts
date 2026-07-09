"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import type { ActionResult } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

type UseActionResultToastOptions = {
  errorTitle?: string;
  refreshOnSuccess?: boolean;
  successMessage?: string;
};

export function useActionResultToast(
  state: ActionResult | null,
  {
    errorTitle,
    refreshOnSuccess = true,
    successMessage,
  }: UseActionResultToastOptions = {},
) {
  const router = useRouter();

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      appToast.success(state.message || successMessage || "Thao tác thành công.");
      if (refreshOnSuccess) router.refresh();
      return;
    }

    if (errorTitle) {
      appToast.error(errorTitle, state.error);
      return;
    }

    appToast.error(state.error);
  }, [errorTitle, refreshOnSuccess, router, state, successMessage]);
}
