import { apiFetch } from "@/lib/api";
import { getAuthSession } from "@/lib/auth";
import type { Product } from "@/features/shop/types";

export type FavoriteItem = {
  id: string;
  createdAt: string;
  product: Product;
};

export type PaginatedFavorites = {
  items: FavoriteItem[];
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

export function getFavorites(page = 1, limit = 12) {
  return request<PaginatedFavorites>(`/favorites?page=${page}&limit=${limit}`);
}

export function getFavoriteProductIds() {
  return request<{ productIds: string[] }>("/favorites/product-ids");
}

export function getFavoriteCount() {
  return request<{ count: number }>("/favorites/count");
}

export function addFavorite(productId: string) {
  return request<FavoriteItem>(`/favorites/${productId}`, { method: "POST" });
}

export function removeFavorite(productId: string) {
  return request<{ productId: string; removed: boolean }>(
    `/favorites/${productId}`,
    { method: "DELETE" },
  );
}
