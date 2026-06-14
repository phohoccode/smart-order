"use client";

import { useMemo, useState, useTransition } from "react";
import { Loader2, Minus, Plus, ShoppingCart } from "lucide-react";
import { appToast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import { addToCartAction } from "./actions";
import { getCartUpdatedEventDetail } from "./cart-count";
import type { Product } from "./types";

function clampQuantity(value: number, maxQuantity: number) {
  if (maxQuantity <= 0) return 0;
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(1, Math.trunc(value)), maxQuantity);
}

export function ProductPurchaseCard({
  cartQuantity = 0,
  orderingDisabledReason = null,
  product,
}: {
  cartQuantity?: number;
  orderingDisabledReason?: string | null;
  product: Product;
}) {
  const stock = Number(product.stock ?? 0);
  const isAvailable = stock > 0;
  const orderingDisabled = Boolean(orderingDisabledReason);
  const [localCartQuantity, setLocalCartQuantity] = useState(() =>
    Math.max(0, Number(cartQuantity) || 0),
  );
  const existingCartQuantity = localCartQuantity;
  const maxAddableQuantity = Math.max(0, stock - existingCartQuantity);
  const canAddMore = isAvailable && maxAddableQuantity > 0 && !orderingDisabled;
  const [quantity, setQuantity] = useState(() =>
    clampQuantity(1, maxAddableQuantity),
  );
  const [isAdded, setIsAdded] = useState(false);
  const [isPending, startTransition] = useTransition();

  const helperText = useMemo(() => {
    if (orderingDisabledReason) return orderingDisabledReason;
    if (!isAvailable) return "Sản phẩm hiện đã hết hàng";
    if (!canAddMore) return "Đã đạt số lượng tối đa trong giỏ hàng";
    return `Có thể đặt tối đa ${maxAddableQuantity.toLocaleString("vi-VN")} sản phẩm`;
  }, [canAddMore, isAvailable, maxAddableQuantity, orderingDisabledReason]);

  function updateQuantity(nextValue: number) {
    setIsAdded(false);
    if (nextValue > maxAddableQuantity) {
      appToast.error("Số lượng vượt quá tồn kho.");
    }
    setQuantity(clampQuantity(nextValue, maxAddableQuantity));
  }

  function addToCart() {
    if (!canAddMore || isPending) return;
    if (quantity > maxAddableQuantity) {
      appToast.error("Số lượng vượt quá tồn kho.");
      return;
    }

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.set("quantity", String(quantity));
        const cart = await addToCartAction(product.id, formData);
        window.dispatchEvent(
          new CustomEvent("smartorder:cart-updated", {
            detail: getCartUpdatedEventDetail(cart),
          }),
        );
        setIsAdded(true);
        const nextCartQuantity = existingCartQuantity + quantity;
        const nextMaxAddableQuantity = Math.max(0, stock - nextCartQuantity);
        setLocalCartQuantity(nextCartQuantity);
        setQuantity(clampQuantity(1, nextMaxAddableQuantity));
        appToast.success("Đã thêm sản phẩm vào giỏ hàng.");
      } catch (error) {
        const rawMessage = error instanceof Error ? error.message : "";
        const message = rawMessage.includes("Requested quantity exceeds stock")
          ? "Số lượng yêu cầu vượt quá tồn kho."
          : rawMessage || "Không thể thêm sản phẩm vào giỏ hàng.";
        appToast.error(message);
      }
    });
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-5 shadow-sm shadow-stone-950/5">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="quantity">
          Số lượng
        </label>
        <div className="flex items-center gap-2">
          <Button
            aria-label="Giảm số lượng"
            disabled={!canAddMore || quantity <= 1 || isPending}
            onClick={() => updateQuantity(quantity - 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Minus className="size-4" />
          </Button>
          <input
            className="h-11 w-24 rounded-lg border border-input bg-card px-3 text-center text-sm font-medium outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
            disabled={!canAddMore || isPending}
            id="quantity"
            max={maxAddableQuantity || undefined}
            min={canAddMore ? 1 : 0}
            name="quantity"
            onChange={(event) => updateQuantity(Number(event.target.value))}
            type="number"
            value={quantity}
          />
          <Button
            aria-label="Tăng số lượng"
            disabled={!canAddMore || quantity >= maxAddableQuantity || isPending}
            onClick={() => updateQuantity(quantity + 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Plus className="size-4" />
          </Button>
        </div>
        {existingCartQuantity > 0 ? (
          <p className="text-xs text-muted-foreground">
            Trong giỏ đã có {existingCartQuantity.toLocaleString("vi-VN")} sản phẩm
          </p>
        ) : null}
        <p className={canAddMore ? "text-xs text-muted-foreground" : "text-sm font-medium text-destructive"}>
          {helperText}
        </p>
      </div>

      <Button
        className="h-11 w-full"
        disabled={!canAddMore || isPending}
        onClick={addToCart}
        type="button"
      >
        {isPending ? <Loader2 className="size-4 animate-spin" /> : <ShoppingCart className="size-4" />}
        {isPending
          ? "Đang thêm..."
          : orderingDisabled
            ? "Tạm dừng nhận đơn"
          : !canAddMore
            ? "Đã đạt số lượng tối đa"
            : isAdded
              ? "Trong giỏ"
              : "Thêm vào giỏ"}
      </Button>
    </div>
  );
}
