import type { Cart } from "@/features/shop/types";

type CartLike = Pick<Cart, "items"> | null | undefined;

export function getCartDistinctItemCount(cart?: CartLike) {
  return cart?.items?.length ?? 0;
}

export function getCartTotalQuantity(cart?: CartLike) {
  return cart?.items?.reduce((total, item) => total + item.quantity, 0) ?? 0;
}

export function getCartUpdatedEventDetail(cart: Cart) {
  const cartItemCount = getCartDistinctItemCount(cart);

  return {
    cart,
    itemCount: cartItemCount,
    cartItemCount,
    cartTotalQuantity: getCartTotalQuantity(cart),
  };
}
