'use server';

import { randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import {
  addProductToCart,
  CART_SESSION_COOKIE,
  clearCurrentCart,
  getCurrentCart,
  removeProductFromCart,
  updateCartQuantity,
} from '@/services/cart.service';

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
  const cart = await addProductToCart(productId, Number.isFinite(quantity) && quantity > 0 ? quantity : 1, sessionId);
  revalidatePath('/products');
  revalidatePath('/cart');
  return cart;
}

export async function getCartAction() {
  return getCurrentCart();
}

export async function updateCartItemQuantityAction(itemId: string, quantity: number) {
  const cart = await updateCartQuantity(itemId, quantity);
  revalidatePath('/cart');
  return cart;
}

export async function removeCartItemAction(itemId: string) {
  const cart = await removeProductFromCart(itemId);
  revalidatePath('/products');
  revalidatePath('/cart');
  return cart;
}

export async function clearCartAction() {
  const cart = await clearCurrentCart();
  revalidatePath('/products');
  revalidatePath('/cart');
  return cart;
}



export async function addToCartFormAction(productId: string, formData?: FormData) {
  await addToCartAction(productId, formData);
}
export async function updateCartItemQuantityFormAction(itemId: string, quantity: number) {
  await updateCartItemQuantityAction(itemId, quantity);
}

export async function removeCartItemFormAction(itemId: string) {
  await removeCartItemAction(itemId);
}

export async function clearCartFormAction() {
  await clearCartAction();
}


