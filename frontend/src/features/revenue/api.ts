import { API_BASE_URL, readApiResponse } from '@/lib/api';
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
  const response = await fetch(`${API_BASE_URL}${path}`, {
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

  return readApiResponse<T>(response);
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

export function getTopProduct(range?: RevenueRange) {
  return request<TopProduct[]>(`/revenue/top-products${buildQuery(range)}`);
}

export function getOrderStats(range?: RevenueRange) {
  return request<OrderStats>(`/revenue/order-stats${buildQuery(range)}`);
}

