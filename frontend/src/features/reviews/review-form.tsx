"use client";

import { useActionState, useEffect } from "react";
import { Star } from "lucide-react";
import { SubmitButton } from "@/components/shared/loading-button";
import { Textarea } from "@/components/ui/textarea";
import { appToast } from "@/lib/toast";
import type { ActionResult } from "@/lib/api-error";

const initialState: ActionResult | null = null;

export function ReviewForm({
  action,
}: {
  action: (
    prevState: ActionResult | null,
    formData: FormData,
  ) => Promise<ActionResult>;
}) {
  const [state, formAction] = useActionState(action, initialState);

  useEffect(() => {
    if (!state) return;
    if (state.success) {
      appToast.success(state.message ?? "Đã gửi đánh giá.");
    } else {
      appToast.error("Không thể gửi đánh giá", state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="min-w-52 space-y-2">
      <label className="sr-only" htmlFor="rating">
        Điểm đánh giá
      </label>
      <select
        className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm lg:h-9"
        defaultValue="5"
        id="rating"
        name="rating"
      >
        {[5, 4, 3, 2, 1].map((rating) => (
          <option key={rating} value={rating}>
            {rating} sao
          </option>
        ))}
      </select>
      <Textarea
        className="min-h-20 text-sm"
        maxLength={1000}
        name="comment"
        placeholder="Cảm nhận của bạn"
      />
      <SubmitButton className="w-full" loadingText="Đang gửi..." size="sm">
        <Star className="size-4" />
        Gửi đánh giá
      </SubmitButton>
    </form>
  );
}
