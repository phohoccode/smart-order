"use client";

import { useActionState, useEffect, useId, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { SubmitButton } from "@/components/shared/loading-button";
import { Textarea } from "@/components/ui/textarea";
import { appToast } from "@/lib/toast";
import type { ActionResult } from "@/lib/api-error";
import type { OrderReview } from "@/features/orders/types";

const initialState: ActionResult<OrderReview> | null = null;

export function ReviewForm({
  action,
  initialReview,
}: {
  action: (
    prevState: ActionResult<OrderReview> | null,
    formData: FormData,
  ) => Promise<ActionResult<OrderReview>>;
  initialReview?: OrderReview;
}) {
  const [state, formAction] = useActionState(action, initialState);
  const fieldId = useId();
  const [rating, setRating] = useState(String(initialReview?.rating ?? 5));
  const [comment, setComment] = useState(initialReview?.comment ?? "");
  const submittedReview = state?.success ? state.data : undefined;
  const review = submittedReview ?? initialReview;
  const hasReviewed = Boolean(review) || state?.success === true;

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
      <label className="sr-only" htmlFor={`${fieldId}-rating`}>
        Điểm đánh giá
      </label>
      <select
        className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm lg:h-9"
        disabled={hasReviewed}
        id={`${fieldId}-rating`}
        name="rating"
        onChange={(event) => setRating(event.target.value)}
        value={review ? String(review.rating) : rating}
      >
        {[5, 4, 3, 2, 1].map((rating) => (
          <option key={rating} value={rating}>
            {rating} sao
          </option>
        ))}
      </select>
      <Textarea
        className="min-h-20 text-sm"
        disabled={hasReviewed}
        maxLength={1000}
        name="comment"
        onChange={(event) => setComment(event.target.value)}
        placeholder="Cảm nhận của bạn"
        value={review ? (review.comment ?? "") : comment}
      />
      <SubmitButton
        className="w-full"
        disabled={hasReviewed}
        loadingText="Đang gửi..."
        size="sm"
      >
        {hasReviewed ? (
          <CheckCircle2 className="size-4" />
        ) : (
          <Star className="size-4" />
        )}
        {hasReviewed ? "Đã đánh giá" : "Gửi đánh giá"}
      </SubmitButton>
    </form>
  );
}
