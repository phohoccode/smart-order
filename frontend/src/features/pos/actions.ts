"use server";

import { revalidatePath } from "next/cache";

import type { Order } from "@/features/orders/types";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { createPosOrder } from "./api";

export async function createPosOrderAction(
  formData: FormData,
): Promise<ActionResult<Order>> {
  try {
    const paymentMethod = formData.get("paymentMethod")?.toString() ?? "CASH";
    const order = await createPosOrder({
      cashReceived: formData.get("cashReceived")
        ? Number(formData.get("cashReceived"))
        : undefined,
      customerName: formData.get("customerName")?.toString() || undefined,
      customerPhone: formData.get("customerPhone")?.toString() || undefined,
      items: JSON.parse(formData.get("itemsJson")?.toString() || "[]") as Array<{
        productId: string;
        quantity: number;
      }>,
      note: formData.get("note")?.toString() || undefined,
      orderType: formData.get("orderType")?.toString() || "DINE_IN",
      paymentMethod,
    });

    revalidatePath("/staff/orders");
    revalidatePath("/staff/pos");
    return { success: true, data: order, message: "Đã tạo đơn tại quầy." };
  } catch (error) {
    return toActionError(error);
  }
}
