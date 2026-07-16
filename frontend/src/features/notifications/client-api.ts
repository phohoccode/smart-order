import { getSession } from "next-auth/react";
import { apiFetch } from "@/lib/api";
import type { NotificationItem, PaginatedNotifications } from "./api";

async function authHeaders() {
  const session = await getSession();
  return session?.accessToken
    ? { Authorization: `Bearer ${session.accessToken}` }
    : undefined;
}

export async function getMyNotificationsClient(page = 1, limit = 10) {
  return apiFetch<PaginatedNotifications>(
    `/notifications/my?page=${page}&limit=${limit}`,
    { headers: await authHeaders() },
  );
}

export async function markNotificationReadClient(id: string) {
  return apiFetch<NotificationItem>(`/notifications/${id}/read`, {
    method: "PATCH",
    headers: await authHeaders(),
  });
}

export async function markAllNotificationsReadClient() {
  return apiFetch<{ updated: number }>("/notifications/read-all", {
    method: "PATCH",
    headers: await authHeaders(),
  });
}
