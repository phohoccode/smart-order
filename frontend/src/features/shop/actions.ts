"use server";

import { cookies } from "next/headers";
import { getAuthSession } from "@/lib/auth";
import type { ActionResult } from "@/lib/api-error";
import { toActionError } from "@/lib/api-error";
import {
  addProductToCart,
  CART_SESSION_COOKIE,
  clearCurrentCart,
  getCurrentCart,
  removeProductFromCart,
  updateCartQuantity,
} from "@/services/cart.service";
import type { Cart } from "./types";
import { createCartSession, isInvalidCartSessionError } from "./api";

const CART_SESSION_TOKEN_PATTERN = /^v1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

async function ensureCartSessionId() {
  const cookieStore = await cookies();
  const existing = cookieStore.get(CART_SESSION_COOKIE)?.value;

  if (existing && CART_SESSION_TOKEN_PATTERN.test(existing)) return existing;

  return createAndStoreCartSession();
}

async function createAndStoreCartSession() {
  const cookieStore = await cookies();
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
  const session = await getAuthSession();
  let sessionId = session?.accessToken
    ? undefined
    : await ensureCartSessionId();
  const quantity = Number(formData?.get("quantity") ?? 1);
  const normalizedQuantity =
    Number.isFinite(quantity) && quantity > 0 ? quantity : 1;

  try {
    return await addProductToCart(productId, normalizedQuantity, sessionId);
  } catch (error) {
    if (!sessionId || !isInvalidCartSessionError(error)) throw error;

    sessionId = await createAndStoreCartSession();
    return addProductToCart(productId, normalizedQuantity, sessionId);
  }
}

export async function getCartAction() {
  return getCurrentCart();
}

export async function syncAuthenticatedCartAction(): Promise<
  ActionResult<Cart>
> {
  try {
    const session = await getAuthSession();
    if (!session?.accessToken || session.user.role !== "CUSTOMER") {
      return {
        success: false,
        code: "AUTH_REQUIRED",
        error: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
        message: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
        statusCode: 401,
      };
    }

    const cart = await getCurrentCart();

    const cookieStore = await cookies();
    cookieStore.delete(CART_SESSION_COOKIE);

    return { success: true, data: cart };
  } catch (error) {
    return toActionError(error);
  }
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
