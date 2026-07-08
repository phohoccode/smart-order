import { apiFetch } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Payment } from './types';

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
