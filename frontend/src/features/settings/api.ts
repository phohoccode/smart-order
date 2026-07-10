import { apiFetch } from '@/lib/api';
import type { PublicSystemSettings, SystemSettings } from './types';

async function request<T>(
  path: string,
  token: string,
  init?: RequestInit,
): Promise<T> {
  return apiFetch<T>(path, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...init?.headers,
    },
  });
}

export function getSettings(token: string) {
  return request<SystemSettings>('/settings', token);
}

export async function getPublicSettings() {
  return apiFetch<PublicSystemSettings>('/settings/public');
}

export function updateSettings(token: string, data: SystemSettings) {
  return request<SystemSettings>('/settings', token, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

