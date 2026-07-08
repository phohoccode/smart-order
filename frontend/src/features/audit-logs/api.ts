import { apiFetch } from '@/lib/api';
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
  return apiFetch<PaginatedAuditLogs>(`/audit-logs${buildQuery(query)}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}
