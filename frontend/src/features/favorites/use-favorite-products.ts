"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/features/shop/types";
import { appToast } from "@/lib/toast";
import { addFavoriteAction, removeFavoriteAction } from "./actions";
import { emitFavoriteUpdated, listenFavoriteUpdated } from "./favorite-events";

type FavoriteChangeHandler = (product: Product, isFavorite: boolean) => void;

export function useFavoriteProducts({
  initialFavoriteProductIds = [],
  onOptimisticChange,
  onRollback,
}: {
  initialFavoriteProductIds?: string[];
  onOptimisticChange?: FavoriteChangeHandler;
  onRollback?: FavoriteChangeHandler;
} = {}) {
  const [favoriteProductIds, setFavoriteProductIds] = useState<
    Record<string, boolean>
  >(() =>
    Object.fromEntries(
      initialFavoriteProductIds.map((productId) => [productId, true]),
    ),
  );
  const [busyFavoriteIds, setBusyFavoriteIds] = useState<
    Record<string, boolean>
  >({});

  useEffect(
    () =>
      listenFavoriteUpdated((detail) => {
        const productId = detail.productId;
        const isFavorite = detail.isFavorite;
        if (!productId || isFavorite === undefined) return;

        setFavoriteProductIds((current) => ({
          ...current,
          [productId]: isFavorite,
        }));
      }),
    [],
  );

  async function toggleFavorite(product: Product) {
    if (busyFavoriteIds[product.id]) return false;

    const isFavorite = Boolean(favoriteProductIds[product.id]);
    const nextIsFavorite = !isFavorite;
    const countDelta = nextIsFavorite ? 1 : -1;

    setBusyFavoriteIds((current) => ({ ...current, [product.id]: true }));
    setFavoriteProductIds((current) => ({
      ...current,
      [product.id]: nextIsFavorite,
    }));
    emitFavoriteUpdated({
      countDelta,
      isFavorite: nextIsFavorite,
      productId: product.id,
    });
    onOptimisticChange?.(product, nextIsFavorite);

    const result = nextIsFavorite
      ? await addFavoriteAction(product.id)
      : await removeFavoriteAction(product.id);

    if (result.success) {
      appToast.success(
        result.message ??
          (nextIsFavorite
            ? "Đã thêm vào yêu thích."
            : "Đã xoá khỏi yêu thích."),
      );
    } else {
      setFavoriteProductIds((current) => ({
        ...current,
        [product.id]: isFavorite,
      }));
      emitFavoriteUpdated({
        countDelta: -countDelta,
        isFavorite,
        productId: product.id,
      });
      onRollback?.(product, isFavorite);
      appToast.error(result.message);
    }

    setBusyFavoriteIds((current) => {
      const next = { ...current };
      delete next[product.id];
      return next;
    });

    return result.success;
  }

  return {
    busyFavoriteIds,
    favoriteProductIds,
    toggleFavorite,
  };
}
