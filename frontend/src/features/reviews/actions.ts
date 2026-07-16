"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import type { OrderReview } from "@/features/orders/types";

export async function createReviewAction(
  orderId: string,
  orderItemId: string,
  _prevState: ActionResult<OrderReview> | null,
  formData: FormData,
): Promise<ActionResult<OrderReview>> {
  try {
    const session = await getAuthSession();
    const review = await apiFetch<OrderReview>("/reviews", {
      method: "POST",
      headers: {
        ...(session?.accessToken
          ? { Authorization: `Bearer ${session.accessToken}` }
          : {}),
      },
      body: JSON.stringify({
        orderId,
        orderItemId,
        rating: Number(formData.get("rating")),
        comment: formData.get("comment")?.toString() || undefined,
      }),
    });

    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/products");
    return {
      success: true,
      data: review,
      message: "Đã gửi đánh giá sản phẩm.",
    };
  } catch (error) {
    return toActionError(error);
  }
}
