import { cookies } from 'next/headers';
import { apiFetch, getApiErrorCode, isApiRequestError } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { Cart, Category, PaginatedProduct, Product } from './types';

export const CART_SESSION_COOKIE = 'smartorder_cart_session';
export const CART_SESSION_INVALID_ERROR_CODE = 'CART_SESSION_INVALID';

export type CartSession = { token: string };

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

type CartRequestInit = RequestInit & { includeCartSession?: boolean };

async function request<T>(path: string, init?: CartRequestInit): Promise<T> {
  const { includeCartSession = false, ...requestInit } = init ?? {};
  const token = await getAccessToken();
  const sessionId =
    includeCartSession && !token ? await getCartSessionId() : undefined;

  return apiFetch<T>(path, {
    ...requestInit,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(sessionId ? { 'x-cart-session-id': sessionId } : {}),
      ...requestInit.headers,
    },
  });
}

export function isInvalidCartSessionError(error: unknown) {
  return (
    isApiRequestError(error) &&
    error.status === 400 &&
    getApiErrorCode(error) === CART_SESSION_INVALID_ERROR_CODE
  );
}

export function createCartSession() {
  return request<CartSession>('/cart/session', { method: 'POST' });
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
  return request<PaginatedProduct>(`/public/products${query ? `?${query}` : ''}`);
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

  try {
    return await request<Cart>('/cart', {
      headers: sessionId ? { 'x-cart-session-id': sessionId } : undefined,
    });
  } catch (error) {
    if (!sessionId || !isInvalidCartSessionError(error)) throw error;

    // Server Components cannot mutate cookies. Authenticated requests recover
    // with the user cart; a Server Action clears the stale guest cookie later.
    return token ? request<Cart>('/cart') : emptyCart;
  }
}

export function addCartItem(
  productId: string,
  quantity: number,
  sessionId?: string,
) {
  return request<Cart>('/cart/items', {
    method: 'POST',
    includeCartSession: true,
    headers: sessionId ? { 'x-cart-session-id': sessionId } : undefined,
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

