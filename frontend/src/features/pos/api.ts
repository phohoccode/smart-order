import { API_BASE_URL, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Category, PaginatedProduct } from '@/features/shop/types';
import type { Order } from '@/features/orders/types';

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await getAccessToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return readApiResponse<T>(response);
}

export function getPosProduct(searchParams?: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return request<{ categories: Category[]; products: PaginatedProduct }>(`/staff/pos/products${query ? `?${query}` : ''}`);
}

export function createPosOrder(data: unknown) {
  return request<Order>('/staff/pos/orders', { method: 'POST', body: JSON.stringify(data) });
}
