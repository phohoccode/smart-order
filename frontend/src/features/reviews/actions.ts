"use server";

import { revalidatePath } from "next/cache";
import { API_BASE_URL, createApiRequestError } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";

export async function createReviewAction(
  orderId: string,
  productId: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const session = await getAuthSession();
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session?.accessToken
          ? { Authorization: `Bearer ${session.accessToken}` }
          : {}),
      },
      body: JSON.stringify({
        orderId,
        productId,
        rating: Number(formData.get("rating")),
        comment: formData.get("comment")?.toString() || undefined,
      }),
    });

    if (!response.ok) {
      throw await createApiRequestError(response);
    }

    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/products");
    return {
      success: true,
      message: "Đã gửi đánh giá sản phẩm.",
    };
  } catch (error) {
    return toActionError(error);
  }
}
