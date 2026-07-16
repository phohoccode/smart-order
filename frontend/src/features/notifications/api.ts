import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: string;
  linkUrl: string | null;
  readAt: string | null;
  createdAt: string;
};

export type PaginatedNotifications = {
  items: NotificationItem[];
  unread: number;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const session = await getAuthSession();
  return apiFetch<T>(path, {
    ...init,
    headers: {
      ...(session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : {}),
      ...init?.headers,
    },
  });
}

export function getMyNotifications(page = 1, limit = 10) {
  return request<PaginatedNotifications>(
    `/notifications/my?page=${page}&limit=${limit}`,
  );
}

export function markNotificationRead(id: string) {
  return request<NotificationItem>(`/notifications/${id}/read`, {
    method: "PATCH",
  });
}

export function markAllNotificationsRead() {
  return request<{ updated: number }>("/notifications/read-all", {
    method: "PATCH",
  });
}
