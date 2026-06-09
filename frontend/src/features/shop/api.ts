import { cookies } from 'next/headers';
import { API_BASE_URL } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Cart, Category, PaginatedProducts, Product } from './types';

export const CART_SESSION_COOKIE = 'smartorder_cart_session';

export const emptyCart: Cart = {
  id: null,
  customerId: null,
  sessionId: null,
  items: [],
  subtotal: 0,
  itemCount: 0,
};

async function getAccessToken() {
  const session = await getAuthSession();
  return session?.accessToken;
}

async function getCartSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_SESSION_COOKIE)?.value;
}

async function request<T>(path: string, init?: RequestInit & { includeCartSession?: boolean }): Promise<T> {
  const token = await getAccessToken();
  const sessionId = init?.includeCartSession ? await getCartSessionId() : undefined;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(sessionId ? { 'x-cart-session-id': sessionId } : {}),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getPublicCategories() {
  return request<Category[]>('/public/categories');
}

export function getPublicProducts(searchParams?: Record<string, string | undefined>) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams ?? {})) {
    if (value) params.set(key, value);
  }

  const query = params.toString();
  return request<PaginatedProducts>(`/public/products${query ? `?${query}` : ''}`);
}

export function getPublicProduct(slug: string) {
  return request<Product>(`/public/products/${slug}`);
}

export async function getCart() {
  const token = await getAccessToken();
  const sessionId = await getCartSessionId();

  if (!token && !sessionId) {
    return emptyCart;
  }

  return request<Cart>('/cart', { includeCartSession: true });
}

export function addCartItem(productId: string, quantity: number, sessionId: string) {
  return request<Cart>('/cart/items', {
    method: 'POST',
    includeCartSession: true,
    headers: { 'x-cart-session-id': sessionId },
    body: JSON.stringify({ productId, quantity }),
  });
}

export function updateCartItem(itemId: string, quantity: number) {
  return request<Cart>(`/cart/items/${itemId}`, {
    method: 'PATCH',
    includeCartSession: true,
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(itemId: string) {
  return request<Cart>(`/cart/items/${itemId}`, {
    method: 'DELETE',
    includeCartSession: true,
  });
}

export function clearCart() {
  return request<Cart>('/cart/clear', {
    method: 'DELETE',
    includeCartSession: true,
  });
}