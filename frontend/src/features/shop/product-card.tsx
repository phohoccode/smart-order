"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  CircleDollarSign,
  CircleSlash,
  Eye,
  Heart,
  Loader2,
  ShoppingCart,
  Tag,
} from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Product } from "./types";

export type ProductCardPrimaryAction = "cart" | "favorite";

export function ProductCard({
  cartQuantity = 0,
  inCart = false,
  isBusy = false,
  isFavorite,
  isFavoriteBusy,
  onRequestRemove,
  onToggleCart,
  onToggleFavorite,
  orderingDisabledReason,
  primaryAction = "cart",
  product,
}: {
  cartQuantity?: number;
  inCart?: boolean;
  isBusy?: boolean;
  isFavorite: boolean;
  isFavoriteBusy: boolean;
  onRequestRemove?: (product: Product) => void;
  onToggleCart?: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  orderingDisabledReason?: string | null;
  primaryAction?: ProductCardPrimaryAction;
  product: Product;
}) {
  const imageUrl = product.images[0]?.imageUrl;
  const isAvailable = product.stock > 0;
  const addDisabled = Boolean(orderingDisabledReason) && !inCart;

  return (
    <article className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-stone-950/5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md hover:shadow-stone-950/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted/70">
        <Link className="block h-full" href={`/products/${product.slug}`}>
          {imageUrl ? (
            <Image
              alt={product.name}
              className="object-cover"
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              src={imageUrl}
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Chưa có ảnh
            </div>
          )}
        </Link>
        <Button
          aria-label={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
          className="absolute right-3 top-3 bg-card/90 shadow-sm backdrop-blur hover:bg-card"
          disabled={isFavoriteBusy}
          onClick={() => onToggleFavorite(product)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          {isFavoriteBusy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Heart
              className={cn(
                "size-4",
                isFavorite && "fill-red-500 text-red-500",
              )}
            />
          )}
        </Button>
      </div>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-3">
            <Link
              className="line-clamp-1 font-medium text-foreground transition-colors hover:text-primary hover:underline"
              href={`/products/${product.slug}`}
            >
              {product.name}
            </Link>
            <StatusBadge tone={isAvailable ? "success" : "neutral"}>
              {isAvailable ? (
                <CheckCircle className="size-3.5" />
              ) : (
                <CircleSlash className="size-3.5" />
              )}
              {isAvailable ? "Còn hàng" : "Hết hàng"}
            </StatusBadge>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Tag className="size-3.5" />
            {product.category.name}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-semibold">
            <CircleDollarSign className="size-4 text-primary" />
            {Number(product.price).toLocaleString()} VND
          </div>
          {primaryAction === "favorite" ? (
            <Button
              className="min-w-32"
              disabled={isFavoriteBusy}
              onClick={() => onToggleFavorite(product)}
              size="sm"
              type="button"
              variant="outline"
            >
              {isFavoriteBusy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Heart className="size-4 fill-red-500 text-red-500" />
              )}
              Bỏ yêu thích
            </Button>
          ) : (
            <Button
              className="min-w-28"
              disabled={!isAvailable || isBusy || addDisabled}
              onClick={() => {
                if (inCart) {
                  onRequestRemove?.(product);
                  return;
                }
                onToggleCart?.(product);
              }}
              size="sm"
              title={
                inCart
                  ? "Bấm để xoá khỏi giỏ hàng"
                  : addDisabled
                    ? (orderingDisabledReason ?? undefined)
                    : undefined
              }
              type="button"
              variant={inCart ? "outline" : "default"}
            >
              {isBusy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : inCart ? (
                <CheckCircle className="size-4" />
              ) : (
                <ShoppingCart className="size-4" />
              )}
              {inCart
                ? `Trong giỏ (${cartQuantity.toLocaleString("vi-VN")})`
                : addDisabled
                  ? "Tạm dừng"
                  : "Thêm"}
            </Button>
          )}
        </div>
        <Link
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "w-full",
          )}
          href={`/products/${product.slug}`}
        >
          <Eye className="size-4" />
          Xem chi tiết
        </Link>
      </div>
    </article>
  );
}
