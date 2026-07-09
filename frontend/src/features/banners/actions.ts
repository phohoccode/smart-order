"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { createBanner, deleteBanner, updateBanner } from "./api";

function optionalString(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text || undefined;
}

function optionalNumber(value: FormDataEntryValue | null) {
  const text = value?.toString().trim();
  return text ? Number(text) : undefined;
}

function checkbox(value: FormDataEntryValue | null) {
  return value === "on";
}

function toPayload(formData: FormData) {
  return {
    title: formData.get("title")?.toString() ?? "",
    description: optionalString(formData.get("description")),
    imageUrl: formData.get("imageUrl")?.toString() ?? "",
    linkUrl: optionalString(formData.get("linkUrl")),
    sortOrder: optionalNumber(formData.get("sortOrder")),
    isActive: checkbox(formData.get("isActive")),
    startsAt: optionalString(formData.get("startsAt")),
    endsAt: optionalString(formData.get("endsAt")),
  };
}

function validateBannerImage(imageUrl: string): ActionResult | null {
  if (imageUrl.trim()) return null;

  return {
    success: false,
    code: "VALIDATION_ERROR",
    error: "Vui lòng upload ảnh banner.",
    message: "Vui lòng upload ảnh banner.",
    statusCode: 400,
  };
}

export async function createBannerAction(
  formData: FormData,
): Promise<ActionResult | never> {
  const payload = toPayload(formData);
  const imageError = validateBannerImage(payload.imageUrl);
  if (imageError) return imageError;

  try {
    await createBanner(payload);
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath("/admin/banners");
  revalidatePath("/");
  redirect("/admin/banners");
}

export async function updateBannerAction(
  id: string,
  formData: FormData,
): Promise<ActionResult | never> {
  const payload = toPayload(formData);
  const imageError = validateBannerImage(payload.imageUrl);
  if (imageError) return imageError;

  try {
    await updateBanner(id, payload);
  } catch (error) {
    return toActionError(error);
  }

  revalidatePath("/admin/banners");
  revalidatePath("/");
  redirect("/admin/banners");
}

export async function deleteBannerAction(id: string): Promise<ActionResult> {
  try {
    await deleteBanner(id);
    revalidatePath("/admin/banners");
    revalidatePath("/");
    return { success: true, message: "Đã xoá banner." };
  } catch (error) {
    return toActionError(error);
  }
}
