import { apiFetch } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type {
  OrderStats,
  RevenuePoint,
  RevenueRange,
  RevenueSummary,
  TopProduct,
} from './types';

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

function buildQuery(range?: RevenueRange) {
  const params = new URLSearchParams();
  if (range?.from) params.set('from', range.from);
  if (range?.to) params.set('to', range.to);
  const query = params.toString();
  return query ? `?${query}` : '';
}

async function request<T>(path: string): Promise<T> {
  const token = await getAccessToken();
  return apiFetch<T>(path, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

export function getRevenueSummary(range?: RevenueRange) {
  return request<RevenueSummary>(`/revenue/summary${buildQuery(range)}`);
}

export function getRevenueDaily(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/daily${buildQuery(range)}`);
}

export function getRevenueWeekly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/weekly${buildQuery(range)}`);
}

export function getRevenueMonthly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/monthly${buildQuery(range)}`);
}

export function getRevenueYearly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/yearly${buildQuery(range)}`);
}

export function getRevenueSeriesClient(
  granularity: Exclude<"daily" | "weekly" | "monthly" | "yearly", "daily">,
  range: RevenueRange,
  accessToken: string,
) {
  return apiFetch<RevenuePoint[]>(
    `/revenue/${granularity}${buildQuery(range)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
}

export function getTopProduct(range?: RevenueRange) {
  return request<TopProduct[]>(`/revenue/top-products${buildQuery(range)}`);
}

export function getOrderStats(range?: RevenueRange) {
  return request<OrderStats>(`/revenue/order-stats${buildQuery(range)}`);
}
