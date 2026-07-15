"use client";

import { useState, useTransition } from "react";
import { appToast } from "@/lib/toast";

import { LoadingButton } from "@/components/shared/loading-button";
import { Input } from "@/components/ui/input";
import { getLabel, orderStatusLabel } from "@/constants/labels";
import { updateOrderStatusAction } from "./actions";
import type { OrderStatus } from "./types";

const statuses: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "DELIVERING",
  "COMPLETED",
  "CANCELLED",
];

export function OrderStatusUpdateForm({
  currentStatus,
  onOptimisticStatusChange,
  orderId,
}: {
  currentStatus: OrderStatus;
  onOptimisticStatusChange?: (status: OrderStatus) => void;
  orderId: string;
}) {
  const [statusSelection, setStatusSelection] = useState<{
    sourceStatus: OrderStatus;
    value: OrderStatus;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const selectedStatus =
    statusSelection?.sourceStatus === currentStatus
      ? statusSelection.value
      : currentStatus;

  function handleSubmit(formData: FormData) {
    const nextStatus = formData.get("status");
    const optimisticStatus =
      typeof nextStatus === "string" && statuses.includes(nextStatus as OrderStatus)
        ? (nextStatus as OrderStatus)
        : null;

    startTransition(async () => {
      if (optimisticStatus) onOptimisticStatusChange?.(optimisticStatus);
      const result = await updateOrderStatusAction(orderId, formData);

      if (!result.success) {
        setStatusSelection(null);
        onOptimisticStatusChange?.(currentStatus);
        appToast.error(result.error);
        return;
      }

      appToast.success(result.message ?? "Đã cập nhật trạng thái đơn hàng.");
    });
  }

  return (
    <form
      action={handleSubmit}
      className="grid gap-3 rounded-lg border p-4 md:grid-cols-[220px_1fr_auto]"
    >
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        disabled={isPending}
        name="status"
        onChange={(event) =>
          setStatusSelection({
            sourceStatus: currentStatus,
            value: event.target.value as OrderStatus,
          })
        }
        value={selectedStatus}
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {getLabel(orderStatusLabel, status)}
          </option>
        ))}
      </select>
      <Input disabled={isPending} name="note" placeholder="Ghi chú trạng thái" />
      <LoadingButton loading={isPending} loadingText="Đang cập nhật..." type="submit">
        Cập nhật trạng thái
      </LoadingButton>
    </form>
  );
}
