"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { addFavorite, removeFavorite } from "./api";

export async function addFavoriteAction(
  productId: string,
): Promise<ActionResult> {
  try {
    await addFavorite(productId);
    revalidatePath("/favorites");
    revalidatePath("/products");
    return { success: true, message: "Đã thêm vào yêu thích." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function removeFavoriteAction(
  productId: string,
): Promise<ActionResult> {
  try {
    await removeFavorite(productId);
    revalidatePath("/favorites");
    revalidatePath("/products");
    return { success: true, message: "Đã xoá khỏi yêu thích." };
  } catch (error) {
    return toActionError(error);
  }
}
