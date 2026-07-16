import { apiFetch } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import { buildQueryString } from '@/lib/search-params';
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

async function request<T>(path: string): Promise<T> {
  const token = await getAccessToken();
  return apiFetch<T>(path, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

export function getRevenueSummary(range?: RevenueRange) {
  return request<RevenueSummary>(`/revenue/summary${buildQueryString(range)}`);
}

export function getRevenueDaily(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/daily${buildQueryString(range)}`);
}

export function getRevenueWeekly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/weekly${buildQueryString(range)}`);
}

export function getRevenueMonthly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/monthly${buildQueryString(range)}`);
}

export function getRevenueYearly(range?: RevenueRange) {
  return request<RevenuePoint[]>(`/revenue/yearly${buildQueryString(range)}`);
}

export function getRevenueSeriesClient(
  granularity: Exclude<"daily" | "weekly" | "monthly" | "yearly", "daily">,
  range: RevenueRange,
  accessToken: string,
) {
  return apiFetch<RevenuePoint[]>(
    `/revenue/${granularity}${buildQueryString(range)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
  );
}

export function getTopProduct(range?: RevenueRange) {
  return request<TopProduct[]>(
    `/revenue/top-products${buildQueryString(range)}`,
  );
}

export function getOrderStats(range?: RevenueRange) {
  return request<OrderStats>(`/revenue/order-stats${buildQueryString(range)}`);
}
