"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import {
  createAddress,
  createDeliveryZone,
  deleteAddress,
  deleteDeliveryZone,
  setDefaultAddress,
  updateAddress,
  updateCustomer,
  updateCustomerVip,
  updateDeliveryZone,
  updateDeliveryZoneStatus,
  updateMyProfile,
} from "./api";

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

function nullableString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || null;
}

function nullableNumber(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : null;
}

function checkbox(value: FormDataEntryValue | null) {
  return value === "on";
}

export async function updateCustomerAction(id: string, formData: FormData): Promise<ActionResult> {
  try {
    await updateCustomer(id, {
      name: formData.get("name")?.toString() ?? "",
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      note: optionalString(formData.get("note")),
    });

    revalidatePath("/admin/customers");
    revalidatePath(`/admin/customers/${id}`);
    return { success: true, message: "Đã cập nhật khách hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateCustomerVipAction(
  id: string,
  isVip: boolean,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await updateCustomerVip(id, isVip);
    revalidatePath("/admin/customers");
    revalidatePath(`/admin/customers/${id}`);
    return { success: true, message: "Đã cập nhật trạng thái VIP." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateMyProfileAction(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await updateMyProfile({
      name: formData.get("name")?.toString() ?? "",
      email: optionalString(formData.get("email")),
      phone: optionalString(formData.get("phone")),
      note: optionalString(formData.get("note")),
    });

    revalidatePath("/profile");

    return {
      success: true,
      message: "Cập nhật hồ sơ thành công.",
    };
  } catch (error) {
    return toActionError(error);
  }
}

export async function createDeliveryZoneAction(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await createDeliveryZone({
      name: formData.get("name")?.toString() ?? "",
      description: optionalString(formData.get("description")),
      deliveryFee: Number(formData.get("deliveryFee") ?? 0),
      isActive: checkbox(formData.get("isActive")),
      centerAddress: nullableString(formData.get("centerAddress")),
      latitude: nullableNumber(formData.get("latitude")),
      longitude: nullableNumber(formData.get("longitude")),
      radiusKm: nullableNumber(formData.get("radiusKm")),
    });

    revalidatePath("/admin/delivery-zones");

    return { success: true, message: "Đã tạo khu vực giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateDeliveryZoneAction(
  id: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await updateDeliveryZone(id, {
      name: formData.get("name")?.toString() ?? "",
      description: optionalString(formData.get("description")),
      deliveryFee: Number(formData.get("deliveryFee") ?? 0),
      isActive: checkbox(formData.get("isActive")),
      centerAddress: nullableString(formData.get("centerAddress")),
      latitude: nullableNumber(formData.get("latitude")),
      longitude: nullableNumber(formData.get("longitude")),
      radiusKm: nullableNumber(formData.get("radiusKm")),
    });

    revalidatePath("/admin/delivery-zones");

    return { success: true, message: "Đã lưu khu vực giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateDeliveryZoneStatusAction(
  id: string,
  isActive: boolean,
  _formData?: FormData,
): Promise<ActionResult> {
  void _formData;
  try {
    await updateDeliveryZoneStatus(id, isActive);
    revalidatePath("/admin/delivery-zones");
    return { success: true, message: "Đã cập nhật trạng thái khu vực giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function deleteDeliveryZoneAction(id: string): Promise<ActionResult> {
  try {
    await deleteDeliveryZone(id);
    revalidatePath("/admin/delivery-zones");
    return { success: true, message: "Đã xoá khu vực giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function createAddressAction(
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await createAddress({
      receiverName: formData.get("receiverName")?.toString() ?? "",
      phone: formData.get("phone")?.toString() ?? "",
      addressLine: formData.get("addressLine")?.toString() ?? "",
      note: optionalString(formData.get("note")),
      deliveryZoneId: formData.get("deliveryZoneId")?.toString() ?? "",
      isDefault: checkbox(formData.get("isDefault")),
    });

    revalidatePath("/profile");
    revalidatePath("/profile/addresses");

    return { success: true, message: "Đã thêm địa chỉ giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function updateAddressAction(
  id: string,
  _prevState: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await updateAddress(id, {
      receiverName: formData.get("receiverName")?.toString() ?? "",
      phone: formData.get("phone")?.toString() ?? "",
      addressLine: formData.get("addressLine")?.toString() ?? "",
      note: optionalString(formData.get("note")),
      deliveryZoneId: formData.get("deliveryZoneId")?.toString() ?? "",
      isDefault: checkbox(formData.get("isDefault")),
    });

    revalidatePath("/profile");
    revalidatePath("/profile/addresses");

    return { success: true, message: "Đã cập nhật địa chỉ giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function deleteAddressAction(id: string): Promise<ActionResult> {
  try {
    await deleteAddress(id);
    revalidatePath("/profile");
    revalidatePath("/profile/addresses");
    return { success: true, message: "Đã xoá địa chỉ giao hàng." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function setDefaultAddressAction(id: string): Promise<ActionResult> {
  try {
    await setDefaultAddress(id);
    revalidatePath("/profile");
    revalidatePath("/profile/addresses");
    return { success: true, message: "Đã đặt làm địa chỉ mặc định." };
  } catch (error) {
    return toActionError(error);
  }
}
