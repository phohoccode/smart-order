import {
  addCartItem,
  CART_SESSION_COOKIE,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from '@/features/shop/api';
import type { Cart } from './types';

export function getCurrentCart(): Promise<Cart> {
  return getCart();
}

export function addProductToCart(productId: string, quantity: number, sessionId: string): Promise<Cart> {
  return addCartItem(productId, quantity, sessionId);
}

export function updateCartQuantity(itemId: string, quantity: number): Promise<Cart> {
  return updateCartItem(itemId, quantity);
}

export function removeProductFromCart(itemId: string): Promise<Cart> {
  return removeCartItem(itemId);
}

export function clearCurrentCart(): Promise<Cart> {
  return clearCart();
}
export { CART_SESSION_COOKIE };
