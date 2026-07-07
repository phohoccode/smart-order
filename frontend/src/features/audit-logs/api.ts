import { API_BASE_URL, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { AuditLogQuery, PaginatedAuditLogs } from './types';

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

function buildQuery(query?: AuditLogQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value) params.set(key, value);
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

export async function getAuditLogs(query?: AuditLogQuery) {
  const token = await getAccessToken();
  const response = await fetch(`${API_BASE_URL}/audit-logs${buildQuery(query)}`, {
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return readApiResponse<PaginatedAuditLogs>(response);
}
