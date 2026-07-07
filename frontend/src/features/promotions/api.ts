import { API_BASE_URL, readApiResponse } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type {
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
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const message = errorData?.message || `Request failed: ${response.status}`;
    throw new Error(message);
  }

  return readApiResponse<T>(response);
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
  return request<AvailablePromotionsResponse>(
    `/promotions/available${query ? `?${query}` : ""}`,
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
