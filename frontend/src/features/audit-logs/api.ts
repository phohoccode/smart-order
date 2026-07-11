import { apiFetch } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import { buildQueryString } from '@/lib/search-params';
import type { AuditLogQuery, PaginatedAuditLogs } from './types';

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

export async function getAuditLogs(query?: AuditLogQuery) {
  const token = await getAccessToken();
  return apiFetch<PaginatedAuditLogs>(`/audit-logs${buildQueryString(query)}`, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}
