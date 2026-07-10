import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type {
  AvailablePromotion,
  AppliedPromotion,
  AvailablePromotionsResponse,
  PaginatedPromotion,
  Promotion,
} from "./types";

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

export function getPromotions(active?: string) {
  const query = active ? `?active=${encodeURIComponent(active)}` : "";
  return request<Promotion[]>(`/promotions${query}`);
}

export function getPaginatedPromotions({
  active,
  limit = 10,
  page = 1,
  search,
}: {
  active?: string;
  limit?: number;
  page?: number;
  search?: string;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
  });

  if (active) params.set("active", active);
  if (search) params.set("search", search);

  return request<PaginatedPromotion>(`/promotions?${params.toString()}`);
}

export function getPromotion(id: string) {
  return request<Promotion>(`/promotions/${id}`);
}

export function getAvailablePromotions(orderAmount?: number) {
  const params = new URLSearchParams();
  if (orderAmount !== undefined) {
    params.set("orderAmount", String(orderAmount));
  }

  const query = params.toString();
  return request<AvailablePromotionsResponse | AvailablePromotion[]>(
    `/promotions/available${query ? `?${query}` : ""}`,
  ).then((response) =>
    Array.isArray(response) ? { items: response } : response,
  );
}

export function createPromotion(data: unknown) {
  return request<Promotion>("/promotions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updatePromotion(id: string, data: unknown) {
  return request<Promotion>(`/promotions/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deletePromotion(id: string) {
  return request<Promotion>(`/promotions/${id}`, { method: "DELETE" });
}

export function applyPromotion(code: string, orderAmount: number) {
  return request<AppliedPromotion>("/promotions/apply", {
    method: "POST",
    body: JSON.stringify({ code, orderAmount }),
  });
}
