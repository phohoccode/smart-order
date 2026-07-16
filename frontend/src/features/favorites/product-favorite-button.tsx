"use client";

import { Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "@/features/shop/types";
import { useFavoriteProducts } from "./use-favorite-products";

export function ProductFavoriteButton({
  className,
  initialIsFavorite,
  product,
}: {
  className?: string;
  initialIsFavorite: boolean;
  product: Product;
}) {
  const { busyFavoriteIds, favoriteProductIds, toggleFavorite } =
    useFavoriteProducts({
      initialFavoriteProductIds: initialIsFavorite ? [product.id] : [],
    });
  const isFavorite = Boolean(favoriteProductIds[product.id]);
  const isBusy = Boolean(busyFavoriteIds[product.id]);

  return (
    <Button
      className={cn("h-11 w-full", className)}
      disabled={isBusy}
      onClick={() => toggleFavorite(product)}
      type="button"
      variant={isFavorite ? "outline" : "secondary"}
    >
      {isBusy ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Heart
          className={cn("size-4", isFavorite && "fill-red-500 text-red-500")}
        />
      )}
      {isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
    </Button>
  );
}
