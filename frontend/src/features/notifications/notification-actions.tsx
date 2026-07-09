"use client";

import { useTransition } from "react";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appToast } from "@/lib/toast";
import {
  markAllNotificationsReadAction,
  markNotificationReadAction,
} from "./actions";

export function MarkNotificationReadButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          const result = await markNotificationReadAction(id);
          if (result.success) {
            appToast.success(result.message ?? "Đã cập nhật thông báo.");
          }
          else appToast.error(result.message);
        });
      }}
      size="sm"
      type="button"
      variant="outline"
    >
      Đã đọc
    </Button>
  );
}

export function MarkAllNotificationsReadButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          const result = await markAllNotificationsReadAction();
          if (result.success) {
            appToast.success(result.message ?? "Đã cập nhật thông báo.");
          }
          else appToast.error(result.message);
        });
      }}
      type="button"
      variant="outline"
    >
      <CheckCheck className="size-4" />
      Đánh dấu đã đọc
    </Button>
  );
}
