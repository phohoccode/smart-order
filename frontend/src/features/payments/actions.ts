"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { createQrPayment, payCash } from "./api";

export async function createQrPaymentAction(
  orderId: string,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await createQrPayment(orderId);
    revalidatePath(`/orders/${orderId}/payment`);
    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/checkout/payment");
    return { success: true, message: "Đã tạo liên kết thanh toán." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function payCashAction(
  orderId: string,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await payCash(orderId, Number(formData.get("cashReceived") ?? 0));
    revalidatePath(`/orders/${orderId}/payment`);
    revalidatePath(`/orders/${orderId}`);
    revalidatePath(`/staff/orders/${orderId}`);
    revalidatePath(`/admin/orders/${orderId}`);
    return { success: true, message: "Đã xác nhận thanh toán tiền mặt." };
  } catch (error) {
    return toActionError(error);
  }
}
