import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { Banner, PaginatedBanners } from "./types";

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

export function getPublicBanners() {
  return apiFetch<Banner[]>("/banners/public");
}

export function getPaginatedBanners({
  limit = 10,
  page = 1,
}: {
  limit?: number;
  page?: number;
}) {
  return request<PaginatedBanners>(`/banners?page=${page}&limit=${limit}`);
}

export function getBanner(id: string) {
  return request<Banner>(`/banners/${id}`);
}

export function createBanner(data: unknown) {
  return request<Banner>("/banners", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateBanner(id: string, data: unknown) {
  return request<Banner>(`/banners/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteBanner(id: string) {
  return request<Banner>(`/banners/${id}`, { method: "DELETE" });
}
