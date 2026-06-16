"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import {
  cancelOrder,
  cancelOrderItem,
  createOrder,
  updateOrderStatus,
} from "./api";
import type { OrderStatus } from "./types";

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

export async function createOrderAction(
  _prevState: ActionResult<{ orderId: string }> | null,
  formData: FormData,
): Promise<ActionResult<{ orderId: string }>> {
  try {
    const order = await createOrder({
      deliveryAddressId: formData.get("deliveryAddressId")?.toString() ?? "",
      note: optionalString(formData.get("note")),
      paymentMethod: formData.get("paymentMethod")?.toString() || "CASH",
      promotionCode: optionalString(formData.get("promotionCode")),
    });

    revalidatePath("/cart");
    revalidatePath("/orders");

    return {
      success: true,
      data: { orderId: order.id },
      message: "Đã tạo đơn hàng.",
    };
  } catch (error) {
    return toActionError(error);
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
