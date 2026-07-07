import { API_BASE_URL, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Category, PaginatedCategory, PaginatedProduct, Product } from './types';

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

export function getCategories() {
  return request<Category[]>('/categories');
}

export function getPaginatedCategories(searchParams?: Record<string, string | undefined>) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) params.set(key, value);
  }

  if (!params.has('page')) params.set('page', '1');
  if (!params.has('limit')) params.set('limit', '10');

  return request<PaginatedCategory>(`/categories?${params.toString()}`);
}

export function getCategory(id: string) {
  return request<Category>(`/categories/${id}`);
}

export function getProducts(searchParams?: Record<string, string | undefined>) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) params.set(key, value);
  }

  const query = params.toString();
  return request<PaginatedProduct>(`/products${query ? `?${query}` : ''}`);
}

export function getProduct(id: string) {
  return request<Product>(`/products/${id}`);
}

export async function createCategory(data: unknown) {
  return request<Category>('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateCategory(id: string, data: unknown) {
  return request<Category>(`/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function deleteCategory(id: string) {
  return request<Category>(`/categories/${id}`, { method: 'DELETE' });
}

export async function createProduct(data: unknown) {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateProduct(id: string, data: unknown) {
  return request<Product>(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

export async function updateProductStatus(id: string, status: string) {
  return request<Product>(`/products/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteProduct(id: string) {
  return request<Product>(`/products/${id}`, { method: 'DELETE' });
}
