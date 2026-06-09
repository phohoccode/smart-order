'use server';

import { randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import {
  addCartItem,
  CART_SESSION_COOKIE,
  clearCart,
  removeCartItem,
  updateCartItem,
} from './api';

async function ensureCartSessionId() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_SESSION_COOKIE)?.value;

  if (existing) return existing;

  const sessionId = randomUUID();
  cookieStore.set(CART_SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  return sessionId;
}

export async function addToCartAction(productId: string, formData?: FormData) {
  const sessionId = await ensureCartSessionId();
  const quantity = Number(formData?.get('quantity') ?? 1);
  await addCartItem(productId, Number.isFinite(quantity) && quantity > 0 ? quantity : 1, sessionId);
  revalidatePath('/products');
  revalidatePath('/cart');
}

export async function updateCartItemQuantityAction(itemId: string, quantity: number) {
  await updateCartItem(itemId, quantity);
  revalidatePath('/cart');
}

export async function removeCartItemAction(itemId: string) {
  await removeCartItem(itemId);
  revalidatePath('/cart');
}

export async function clearCartAction() {
  await clearCart();
  revalidatePath('/cart');
}