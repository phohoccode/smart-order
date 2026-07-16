import { apiFetch } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Category, PaginatedProduct, Product } from '@/features/shop/types';
import type { Order } from '@/features/orders/types';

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

export function getPosProduct(searchParams?: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return request<{ categories: Category[]; products: PaginatedProduct }>(
    `/staff/pos/products${query ? `?${query}` : ''}`,
  );
}

export function createPosOrder(data: unknown) {
  return request<Order>('/staff/pos/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function getPosProductAvailability(productIds: string[]) {
  return request<Product[]>('/staff/pos/products/availability', {
    method: 'POST',
    body: JSON.stringify({ productIds }),
  });
}
