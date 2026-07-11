import { apiFetchResult } from "@/lib/api";
import type { Order, PaginatedOrders } from "./types";

type AuthClientParams = {
  accessToken: string;
  signal?: AbortSignal;
};

type OrderListParams = AuthClientParams & {
  limit?: number;
  page?: number;
  search?: string;
  status?: string;
};

function authHeaders(accessToken: string) {
  return { Authorization: `Bearer ${accessToken}` };
}

export async function getPaginatedMyOrdersClient({
  accessToken,
  limit = 10,
  page = 1,
  signal,
}: OrderListParams) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });
  const result = await apiFetchResult<PaginatedOrders>(
    `/orders/my?${params.toString()}`,
    { headers: authHeaders(accessToken), signal },
  );

  return result.success ? result.data : null;
}

export async function getPaginatedOrdersClient({
  accessToken,
  limit = 10,
  page = 1,
  search,
  signal,
  status,
}: OrderListParams) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });
  if (search) params.set("search", search);
  if (status) params.set("status", status);

  const result = await apiFetchResult<PaginatedOrders>(
    `/orders?${params.toString()}`,
    { headers: authHeaders(accessToken), signal },
  );

  return result.success ? result.data : null;
}

export async function getMyOrderClient({
  accessToken,
  orderId,
  signal,
}: AuthClientParams & { orderId: string }) {
  const result = await apiFetchResult<Order>(`/orders/my/${orderId}`, {
    headers: authHeaders(accessToken),
    signal,
  });

  return result.success ? result.data : null;
}

export async function getOrderClient({
  accessToken,
  orderId,
  signal,
}: AuthClientParams & { orderId: string }) {
  const result = await apiFetchResult<Order>(`/orders/${orderId}`, {
    headers: authHeaders(accessToken),
    signal,
  });

  return result.success ? result.data : null;
}
