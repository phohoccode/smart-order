"use server";

import { cookies } from "next/headers";
import {
  addProductToCart,
  CART_SESSION_COOKIE,
  clearCurrentCart,
  getCurrentCart,
  removeProductFromCart,
  updateCartQuantity,
} from "@/services/cart.service";
import { createCartSession } from "./api";

const CART_SESSION_TOKEN_PATTERN = /^v1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

async function ensureCartSessionId() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_SESSION_COOKIE)?.value;

  if (existing && CART_SESSION_TOKEN_PATTERN.test(existing)) return existing;

  const { token } = await createCartSession();
  cookieStore.set(CART_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return token;
}

export async function addToCartAction(productId: string, formData?: FormData) {
  const sessionId = await ensureCartSessionId();
  const quantity = Number(formData?.get("quantity") ?? 1);

  return addProductToCart(
    productId,
    Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
    sessionId,
  );
}

export async function getCartAction() {
  return getCurrentCart();
}

export async function updateCartItemQuantityAction(
  itemId: string,
  quantity: number,
) {
  return updateCartQuantity(itemId, quantity);
}

export async function removeCartItemAction(itemId: string) {
  return removeProductFromCart(itemId);
}

export async function clearCartAction() {
  return clearCurrentCart();
}

export async function addToCartFormAction(productId: string, formData?: FormData) {
  await addToCartAction(productId, formData);
}

export async function updateCartItemQuantityFormAction(
  itemId: string,
  quantity: number,
) {
  await updateCartItemQuantityAction(itemId, quantity);
}

export async function removeCartItemFormAction(itemId: string) {
  await removeCartItemAction(itemId);
}

export async function clearCartFormAction() {
  await clearCartAction();
}
