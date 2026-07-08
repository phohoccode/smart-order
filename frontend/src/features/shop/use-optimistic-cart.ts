"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getErrorMessage } from "@/lib/api-error";
import { appToast } from "@/lib/toast";
import {
  clearCartAction,
  removeCartItemAction,
  updateCartItemQuantityAction,
} from "./actions";
import { getCartUpdatedEventDetail } from "./cart-count";
import type { Cart } from "./types";

const CART_UPDATE_DEBOUNCE_MS = 400;

function recalculateCart(cart: Cart): Cart {
  const subtotal = cart.items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  return {
    ...cart,
    itemCount: cart.items.reduce((total, item) => total + item.quantity, 0),
    subtotal,
  };
}

function emitCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: getCartUpdatedEventDetail(cart),
    }),
  );
}

function getCartErrorMessage(error: unknown) {
  const message = getErrorMessage(error);

  if (
    message.includes("tồn kho") ||
    message.includes("vượt quá") ||
    message.includes("exceeds stock")
  ) {
    return "Số lượng sản phẩm đã thay đổi.";
  }

  return message || "Không thể cập nhật giỏ hàng.";
}

export function useOptimisticCart(initialCart: Cart) {
  const [cart, setCart] = useState(initialCart);
  const cartRef = useRef(initialCart);
  const confirmedCartRef = useRef(initialCart);
  const timersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const versionsRef = useRef(new Map<string, number>());
  const pendingItemIdsRef = useRef(new Set<string>());
  const pendingQuantitiesRef = useRef(new Map<string, number>());

  const setOptimisticCart = useCallback((nextCart: Cart) => {
    cartRef.current = nextCart;
    setCart(nextCart);
    emitCartUpdated(nextCart);
  }, []);

  const rollbackItem = useCallback(
    (itemId: string) => {
      const confirmedItem = confirmedCartRef.current.items.find(
        (item) => item.id === itemId,
      );
      const currentCart = cartRef.current;
      const nextItems = confirmedItem
        ? currentCart.items.map((item) =>
            item.id === itemId
              ? { ...item, quantity: confirmedItem.quantity }
              : item,
          )
        : currentCart.items.filter((item) => item.id !== itemId);

      setOptimisticCart(recalculateCart({ ...currentCart, items: nextItems }));
    },
    [setOptimisticCart],
  );

  const syncItemQuantity = useCallback(
    async (itemId: string, quantity: number, version: number) => {
      try {
        const serverCart = await updateCartItemQuantityAction(itemId, quantity);
        confirmedCartRef.current = serverCart;

        if (versionsRef.current.get(itemId) === version) {
          pendingItemIdsRef.current.delete(itemId);
          pendingQuantitiesRef.current.delete(itemId);

          if (pendingItemIdsRef.current.size === 0) {
            setOptimisticCart(serverCart);
          }
        }

        return true;
      } catch (error) {
        if (versionsRef.current.get(itemId) === version) {
          pendingItemIdsRef.current.delete(itemId);
          pendingQuantitiesRef.current.delete(itemId);
          rollbackItem(itemId);
          appToast.error(getCartErrorMessage(error));
        }

        return false;
      }
    },
    [rollbackItem, setOptimisticCart],
  );

  const updateQuantity = useCallback(
    (itemId: string, nextQuantity: number) => {
      const currentCart = cartRef.current;
      const currentItem = currentCart.items.find((item) => item.id === itemId);

      if (!currentItem) return;

      if (currentItem.product.stock <= 0) {
        appToast.error("Số lượng sản phẩm đã thay đổi.");
        return;
      }

      const clampedQuantity = Math.min(
        Math.max(1, Math.trunc(nextQuantity)),
        currentItem.product.stock,
      );

      if (clampedQuantity === currentItem.quantity) return;

      const optimisticCart = recalculateCart({
        ...currentCart,
        items: currentCart.items.map((item) =>
          item.id === itemId ? { ...item, quantity: clampedQuantity } : item,
        ),
      });
      const nextVersion = (versionsRef.current.get(itemId) ?? 0) + 1;
      const existingTimer = timersRef.current.get(itemId);

      if (existingTimer) clearTimeout(existingTimer);

      versionsRef.current.set(itemId, nextVersion);
      pendingItemIdsRef.current.add(itemId);
      pendingQuantitiesRef.current.set(itemId, clampedQuantity);
      setOptimisticCart(optimisticCart);

      timersRef.current.set(
        itemId,
        setTimeout(() => {
          timersRef.current.delete(itemId);
          void syncItemQuantity(itemId, clampedQuantity, nextVersion);
        }, CART_UPDATE_DEBOUNCE_MS),
      );
    },
    [setOptimisticCart, syncItemQuantity],
  );

  const flushPendingUpdates = useCallback(async () => {
    const pendingUpdates = Array.from(pendingQuantitiesRef.current.entries());

    if (!pendingUpdates.length) return true;

    const results = await Promise.all(
      pendingUpdates.map(([itemId, quantity]) => {
        const timer = timersRef.current.get(itemId);
        if (timer) {
          clearTimeout(timer);
          timersRef.current.delete(itemId);
        }

        return syncItemQuantity(
          itemId,
          quantity,
          versionsRef.current.get(itemId) ?? 0,
        );
      }),
    );

    return results.every(Boolean);
  }, [syncItemQuantity]);

  const removeItem = useCallback(
    async (itemId: string) => {
      const previousCart = cartRef.current;
      const timer = timersRef.current.get(itemId);

      if (timer) {
        clearTimeout(timer);
        timersRef.current.delete(itemId);
      }

      pendingItemIdsRef.current.delete(itemId);
      pendingQuantitiesRef.current.delete(itemId);

      setOptimisticCart(
        recalculateCart({
          ...previousCart,
          items: previousCart.items.filter((item) => item.id !== itemId),
        }),
      );

      try {
        const serverCart = await removeCartItemAction(itemId);
        confirmedCartRef.current = serverCart;
        setOptimisticCart(serverCart);
      } catch (error) {
        setOptimisticCart(previousCart);
        appToast.error(getCartErrorMessage(error));
      }
    },
    [setOptimisticCart],
  );

  const clearCart = useCallback(async () => {
    const previousCart = cartRef.current;

    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    pendingItemIdsRef.current.clear();
    pendingQuantitiesRef.current.clear();
    setOptimisticCart(recalculateCart({ ...previousCart, items: [] }));

    try {
      const serverCart = await clearCartAction();
      confirmedCartRef.current = serverCart;
      setOptimisticCart(serverCart);
    } catch (error) {
      setOptimisticCart(previousCart);
      appToast.error(getCartErrorMessage(error));
    }
  }, [setOptimisticCart]);

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return {
    cart,
    clearCart,
    flushPendingUpdates,
    removeItem,
    updateQuantity,
  };
}
