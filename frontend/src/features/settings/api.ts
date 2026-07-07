import { API_BASE_URL, createApiRequestError, readApiResponse } from '@/lib/api';
import type { SystemSettings } from './types';

async function request<T>(
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<T>(response);
}

export function getSettings(token: string) {
  return request<SystemSettings>('/settings', token);
}

export async function getPublicSettings() {
  const response = await fetch(`${API_BASE_URL}/settings/public`, {
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<SystemSettings>(response);
}

export function updateSettings(token: string, data: SystemSettings) {
  return request<SystemSettings>('/settings', token, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}
