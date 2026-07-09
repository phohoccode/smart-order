"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import { markAllNotificationsRead, markNotificationRead } from "./api";

export async function markNotificationReadAction(
  id: string,
): Promise<ActionResult> {
  try {
    await markNotificationRead(id);
    revalidatePath("/notifications");
    return { success: true, message: "Đã đánh dấu thông báo đã đọc." };
  } catch (error) {
    return toActionError(error);
  }
}

export async function markAllNotificationsReadAction(): Promise<ActionResult> {
  try {
    await markAllNotificationsRead();
    revalidatePath("/notifications");
    return { success: true, message: "Đã đánh dấu tất cả thông báo đã đọc." };
  } catch (error) {
    return toActionError(error);
  }
}
