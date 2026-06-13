"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { appToast } from "@/lib/toast";

import { LoadingButton } from "@/components/shared/loading-button";
import { checkInAction, checkOutAction } from "./actions";

export function AttendanceActions({
  canCheckOut,
  disableCheckIn,
}: {
  canCheckOut: boolean;
  disableCheckIn: boolean;
}) {
  const router = useRouter();
  const [isCheckingIn, startCheckIn] = useTransition();
  const [isCheckingOut, startCheckOut] = useTransition();

  function handleCheckIn() {
    startCheckIn(async () => {
      const result = await checkInAction();
      if (!result.success) {
        appToast.error(result.error);
        return;
      }
      appToast.success(result.message ?? "Đã vào ca.");
      router.refresh();
    });
  }

  function handleCheckOut() {
    startCheckOut(async () => {
      const result = await checkOutAction();
      if (!result.success) {
        appToast.error(result.error);
        return;
      }
      appToast.success(result.message ?? "Đã ra ca.");
      router.refresh();
    });
  }

  return (
    <div className="flex gap-2">
      <LoadingButton
        disabled={disableCheckIn || isCheckingOut}
        loading={isCheckingIn}
        loadingText="Đang vào ca..."
        onClick={handleCheckIn}
        type="button"
        variant="outline"
      >
        Vào ca
      </LoadingButton>
      <LoadingButton
        disabled={!canCheckOut || isCheckingIn}
        loading={isCheckingOut}
        loadingText="Đang ra ca..."
        onClick={handleCheckOut}
        type="button"
      >
        Ra ca
      </LoadingButton>
    </div>
  );
}
