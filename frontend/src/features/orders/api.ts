import { API_BASE_URL } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Order, OrderStatus } from './types';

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

  return response.json() as Promise<T>;
}

export function createOrder(data: unknown) {
  return request<Order>('/orders', { method: 'POST', body: JSON.stringify(data) });
}

export function getMyOrders() {
  return request<Order[]>('/orders/my');
}

export function getMyOrder(id: string) {
  return request<Order>(`/orders/my/${id}`);
}

export function getOrders(status?: string) {
  const query = status ? `?status=${encodeURIComponent(status)}` : '';
  return request<Order[]>(`/orders${query}`);
}

export function getOrder(id: string) {
  return request<Order>(`/orders/${id}`);
}

export function updateOrderStatus(id: string, status: OrderStatus, note?: string) {
  return request<Order>(`/orders/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status, note }),
  });
}

export function cancelOrder(id: string, reason?: string) {
  return request<Order>(`/orders/${id}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
}

export function cancelOrderItem(orderId: string, itemId: string, reason: string) {
  return request<Order>(`/orders/${orderId}/items/${itemId}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
}
