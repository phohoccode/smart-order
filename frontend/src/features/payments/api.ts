import { API_BASE_URL, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Payment } from './types';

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

export function createQrPayment(orderId: string) {
  return request<Payment>('/payments/create-qr', {
    method: 'POST',
    body: JSON.stringify({ orderId }),
  });
}

export function getPaymentsByOrder(orderId: string) {
  return request<Payment[]>(`/payments/order/${orderId}`);
}

export function payCash(orderId: string, cashReceived: number) {
  return request<Payment>('/payments/cash', {
    method: 'POST',
    body: JSON.stringify({ orderId, cashReceived }),
  });
}
