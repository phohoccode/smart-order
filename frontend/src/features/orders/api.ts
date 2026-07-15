import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { Order, OrderStatus, PaginatedOrders } from "./types";

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getAccessToken();
  return apiFetch<T>(path, {
    ...init,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });
}

export function createOrder(data: unknown, idempotencyKey: string) {
  return request<Order>("/orders", {
    method: "POST",
    headers: { "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(data),
  });
}

export function getPaginatedMyOrders({
  limit = 10,
  page = 1,
}: {
  limit?: number;
  page?: number;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  return request<PaginatedOrders>(`/orders/my?${params.toString()}`);
}

export async function getMyOrders() {
  const data = await getPaginatedMyOrders({ limit: 50, page: 1 });
  return data.items;
}

export function getMyOrder(id: string) {
  return request<Order>(`/orders/my/${id}`);
}

export function getPaginatedOrders({
  limit = 10,
  page = 1,
  search,
  status,
}: {
  limit?: number;
  page?: number;
  search?: string;
  status?: string;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  if (status) params.set("status", status);
  if (search) params.set("search", search);

  return request<PaginatedOrders>(`/orders?${params.toString()}`);
}

export async function getOrders(status?: string) {
  const data = await getPaginatedOrders({ limit: 200, page: 1, status });
  return data.items;
}

export function getOrder(id: string) {
  return request<Order>(`/orders/${id}`);
}

export function updateOrderStatus(
  id: string,
  status: OrderStatus,
  note?: string,
) {
  return request<Order>(`/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, note }),
  });
}

export function cancelOrder(id: string, reason?: string) {
  return request<Order>(`/orders/${id}/cancel`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}

export function cancelOrderItem(
  orderId: string,
  itemId: string,
  reason: string,
) {
  return request<Order>(`/orders/${orderId}/items/${itemId}/cancel`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
}
