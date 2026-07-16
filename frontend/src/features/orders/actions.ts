"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import {
  createManualQrPayment,
  createPayosPayment,
} from "@/features/payments/api";
import { optionalString } from "@/lib/form-data";
import {
  cancelOrder,
  cancelOrderItem,
  createOrder,
  updateOrderStatus,
} from "./api";
import type { OrderStatus, PaymentMethod } from "./types";

export type CheckoutActionResult =
  | {
      success: true;
      orderId: string;
      orderCode?: string;
      paymentMethod: PaymentMethod;
      redirectTo: string;
      message?: string;
    }
  | {
      success: false;
      error: string;
      statusCode?: number;
};

export async function createOrderAction(
  _prevState: CheckoutActionResult | null,
  formData: FormData,
): Promise<CheckoutActionResult> {
  try {
    const requestedPaymentMethod =
      (formData.get("paymentMethod")?.toString() as
        | PaymentMethod
        | undefined) ?? "CASH";
    const idempotencyKey = formData.get("idempotencyKey")?.toString() ?? "";
    const order = await createOrder(
      {
        deliveryAddressId: formData.get("deliveryAddressId")?.toString() ?? "",
        note: optionalString(formData.get("note")),
        paymentMethod: requestedPaymentMethod,
        promotionCode: optionalString(formData.get("promotionCode")),
      },
      idempotencyKey,
    );
    const paymentMethod = order.paymentMethod ?? requestedPaymentMethod;
    const redirectTo =
      paymentMethod === "CASH"
        ? `/orders/${order.id}`
        : `/checkout/payment?orderId=${encodeURIComponent(order.id)}`;
    const paymentLinkResult =
      paymentMethod === "QR"
        ? await createManualQrPayment(order.id)
            .then(() => ({ created: true, error: undefined }))
            .catch((error) => {
              const actionError = toActionError(error);
              return { created: false, error: actionError.error };
            })
        : paymentMethod === "PAYOS"
          ? await createPayosPayment(order.id)
              .then(() => ({ created: true, error: undefined }))
              .catch((error) => {
                const actionError = toActionError(error);
                return { created: false, error: actionError.error };
              })
          : { created: false, error: undefined as string | undefined };

    revalidatePath("/cart");
    revalidatePath("/orders");
    revalidatePath(`/orders/${order.id}`);
    revalidatePath(`/orders/${order.id}/payment`);
    revalidatePath("/checkout/payment");

    return {
      success: true,
      orderId: order.id,
      orderCode: order.orderCode,
      paymentMethod,
      redirectTo,
      message:
        paymentMethod === "CASH" || paymentLinkResult.created
          ? "Đặt hàng thành công."
          : `Đặt hàng thành công, nhưng chưa tạo được liên kết thanh toán. ${paymentLinkResult.error ?? ""}`.trim(),
    };
  } catch (error) {
    const actionError = toActionError(error);
    return {
      success: false,
      error: actionError.error,
      statusCode: actionError.statusCode,
    };
  }
}

export async function cancelOrderAction(id: string, formData?: FormData) {
  try {
    await cancelOrder(id, optionalString(formData?.get("reason") ?? null));
    revalidatePath("/orders");
    revalidatePath(`/orders/${id}`);
    revalidatePath("/admin/orders");
    revalidatePath("/staff/orders");
    return {
      success: true,
      message: "Huỷ đơn thành công.",
    } satisfies ActionResult;
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateOrderStatusAction(id: string, formData: FormData) {
  try {
    await updateOrderStatus(
      id,
      formData.get("status")?.toString() as OrderStatus,
      optionalString(formData.get("note")),
    );
    revalidatePath("/admin/orders");
    revalidatePath("/staff/orders");
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath(`/staff/orders/${id}`);
    return {
      success: true,
      message: "Đã cập nhật trạng thái đơn hàng.",
    } satisfies ActionResult;
  } catch (error) {
    return toActionError(error);
  }
}

export async function cancelOrderItemAction(
  orderId: string,
  itemId: string,
  formData: FormData,
) {
  try {
    await cancelOrderItem(
      orderId,
      itemId,
      formData.get("reason")?.toString() ?? "Huỷ bởi nhân viên",
    );
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath(`/staff/orders/${orderId}`);
    return {
      success: true,
      message: "Huỷ món thành công.",
    } satisfies ActionResult;
  } catch (error) {
    return toActionError(error);
  }
}
