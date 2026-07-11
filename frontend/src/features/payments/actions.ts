"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import {
  confirmManualPayment,
  createManualQrPayment,
  createPayosPayment,
  payCash,
} from "./api";

export async function createManualQrPaymentAction(
  orderId: string,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await createManualQrPayment(orderId);
    revalidatePath(`/orders/${orderId}/payment`);
    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/checkout/payment");
    return { success: true, message: "Đã tạo mã QR chuyển khoản." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function createPayosPaymentAction(
  orderId: string,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await createPayosPayment(orderId);
    revalidatePath(`/orders/${orderId}/payment`);
    revalidatePath(`/orders/${orderId}`);
    revalidatePath("/checkout/payment");
    return { success: true, message: "Đã tạo liên kết thanh toán PayOS." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function confirmManualPaymentAction(
  paymentId: string,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    const payment = await confirmManualPayment(paymentId);
    revalidatePath(`/orders/${payment.orderId}/payment`);
    revalidatePath(`/orders/${payment.orderId}`);
    revalidatePath(`/staff/orders/${payment.orderId}`);
    revalidatePath(`/admin/orders/${payment.orderId}`);
    return { success: true, message: "Đã xác nhận chuyển khoản thủ công." };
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
