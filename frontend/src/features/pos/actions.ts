"use server";

import { revalidatePath } from "next/cache";

import type { Order } from "@/features/orders/types";
import type { Product } from "@/features/shop/types";
import { getApiErrorCode } from "@/lib/api";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { createPosOrder, getPosProductAvailability } from "./api";

const INVENTORY_ERROR_CODES = new Set([
  "POS_PRODUCT_UNAVAILABLE",
  "POS_STOCK_CHANGED",
]);

type PosOrderFailure = Extract<
  ActionResult<Order>,
  { success: false }
> & {
  inventory?: Product[];
};

export type PosOrderActionResult =
  | Extract<ActionResult<Order>, { success: true }>
  | PosOrderFailure;

export async function createPosOrderAction(
  formData: FormData,
): Promise<PosOrderActionResult> {
  let items: Array<{ productId: string; quantity: number }> = [];

  try {
    items = JSON.parse(
      formData.get("itemsJson")?.toString() || "[]",
    ) as typeof items;
    const paymentMethod = formData.get("paymentMethod")?.toString() ?? "CASH";
    const order = await createPosOrder({
      cashReceived: formData.get("cashReceived")
        ? Number(formData.get("cashReceived"))
        : undefined,
      customerName: formData.get("customerName")?.toString() || undefined,
      customerPhone: formData.get("customerPhone")?.toString() || undefined,
      items,
      note: formData.get("note")?.toString() || undefined,
      orderType: formData.get("orderType")?.toString() || "DINE_IN",
      paymentMethod,
    });

    revalidatePath("/staff/orders");
    revalidatePath("/staff/pos");
    return { success: true, data: order, message: "Đã tạo đơn tại quầy." };
  } catch (error) {
    const actionError = toActionError(error);
    const errorCode = getApiErrorCode(error);

    if (errorCode && INVENTORY_ERROR_CODES.has(errorCode) && items.length) {
      try {
        const inventory = await getPosProductAvailability(
          items.map((item) => item.productId),
        );
        return { ...actionError, inventory };
      } catch {
        return actionError;
      }
    }

    return actionError;
  }
}
