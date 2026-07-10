"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Loader2, Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/api-error";
import { appToast } from "@/lib/toast";
import { addToCartAction, updateCartItemQuantityAction } from "./actions";
import { getCartUpdatedEventDetail } from "./cart-count";
import type { Cart, CartItem, Product } from "./types";

type ProductCartItem = Pick<CartItem, "id" | "productId" | "quantity">;

function clampQuantity(value: number, maxQuantity: number) {
  if (maxQuantity <= 0) return 0;
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(1, Math.trunc(value)), maxQuantity);
}

function emitCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: getCartUpdatedEventDetail(cart),
    }),
  );
}

function findProductCartItem(cart: Cart | null | undefined, productId: string) {
  return cart?.items.find((item) => item.productId === productId) ?? null;
}

function getCartErrorMessage(error: unknown) {
  const rawMessage = getErrorMessage(error);

  if (
    rawMessage.includes("Requested quantity exceeds stock") ||
    rawMessage.includes("vượt quá") ||
    rawMessage.includes("exceeds stock")
  ) {
    return "Số lượng yêu cầu vượt quá tồn kho.";
  }

  return rawMessage || "Không thể cập nhật giỏ hàng.";
}

export function ProductPurchaseCard({
  cartItem = null,
  orderingDisabledReason = null,
  product,
}: {
  cartItem?: ProductCartItem | null;
  orderingDisabledReason?: string | null;
  product: Product;
}) {
  const stock = Number(product.stock ?? 0);
  const isAvailable = stock > 0;
  const orderingDisabled = Boolean(orderingDisabledReason);
  const [currentCartItem, setCurrentCartItem] =
    useState<ProductCartItem | null>(cartItem);
  const [quantity, setQuantity] = useState(() =>
    clampQuantity(cartItem?.quantity ?? 1, stock),
  );
  const [isPending, startTransition] = useTransition();
  const hasCartItem = Boolean(currentCartItem);
  const canSubmit =
    isAvailable && !orderingDisabled && quantity >= 1 && quantity <= stock;

  useEffect(() => {
    function handleCartUpdated(event: Event) {
      const detail = (event as CustomEvent<{ cart?: Cart }>).detail;
      if (!detail?.cart) return;

      const nextCartItem = findProductCartItem(detail.cart, product.id);
      setCurrentCartItem(nextCartItem);
      setQuantity(clampQuantity(nextCartItem?.quantity ?? 1, stock));
    }

    window.addEventListener("smartorder:cart-updated", handleCartUpdated);
    return () =>
      window.removeEventListener("smartorder:cart-updated", handleCartUpdated);
  }, [product.id, stock]);

  const helperText = useMemo(() => {
    if (orderingDisabledReason) return orderingDisabledReason;
    if (!isAvailable) return "Sản phẩm hiện đã hết hàng";
    if (currentCartItem) {
      return `Số lượng hiện tại trong giỏ: ${currentCartItem.quantity.toLocaleString(
        "vi-VN",
      )} sản phẩm`;
    }

    return `Có thể đặt tối đa ${stock.toLocaleString("vi-VN")} sản phẩm`;
  }, [currentCartItem, isAvailable, orderingDisabledReason, stock]);

  function updateQuantity(nextValue: number) {
    if (nextValue > stock) {
      appToast.error("Số lượng vượt quá tồn kho.");
    }
    setQuantity(clampQuantity(nextValue, stock));
  }

  function submitCartQuantity() {
    if (!canSubmit || isPending) return;

    const previousCartItem = currentCartItem;

    if (currentCartItem) {
      setCurrentCartItem({ ...currentCartItem, quantity });
    }

    startTransition(async () => {
      try {
        let cart: Cart;

        if (previousCartItem) {
          cart = await updateCartItemQuantityAction(previousCartItem.id, quantity);
          appToast.success("Đã cập nhật số lượng");
        } else {
          const formData = new FormData();
          formData.set("quantity", String(quantity));
          cart = await addToCartAction(product.id, formData);
          appToast.success("Đã thêm vào giỏ hàng");
        }

        const nextCartItem = findProductCartItem(cart, product.id);
        setCurrentCartItem(nextCartItem);
        setQuantity(clampQuantity(nextCartItem?.quantity ?? 1, stock));
        emitCartUpdated(cart);
      } catch (error) {
        setCurrentCartItem(previousCartItem);
        setQuantity(clampQuantity(previousCartItem?.quantity ?? quantity, stock));
        appToast.error(getCartErrorMessage(error));
      }
    });
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 shadow-sm shadow-stone-950/5 sm:p-5">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="quantity">
          Số lượng
        </label>
        <div className="flex items-center gap-2">
          <Button
            aria-label="Giảm số lượng"
            disabled={!canSubmit || quantity <= 1 || isPending}
            onClick={() => updateQuantity(quantity - 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Minus className="size-4" />
          </Button>
          <input
            className="h-11 w-24 rounded-lg border border-input bg-card px-3 text-center text-sm font-medium outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
            disabled={!isAvailable || orderingDisabled || isPending}
            id="quantity"
            max={stock || undefined}
            min={isAvailable ? 1 : 0}
            name="quantity"
            onChange={(event) => updateQuantity(Number(event.target.value))}
            type="number"
            value={quantity}
          />
          <Button
            aria-label="Tăng số lượng"
            disabled={!canSubmit || quantity >= stock || isPending}
            onClick={() => updateQuantity(quantity + 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Plus className="size-4" />
          </Button>
        </div>
        <p
          className={
            canSubmit
              ? "text-xs text-muted-foreground"
              : "text-sm font-medium text-destructive"
          }
        >
          {helperText}
        </p>
      </div>

      <Button
        className="h-11 w-full"
        disabled={!canSubmit || isPending}
        onClick={submitCartQuantity}
        type="button"
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ShoppingCart className="size-4" />
        )}
        {isPending
          ? "Đang xử lý..."
          : orderingDisabled
            ? "Tạm dừng nhận đơn"
            : !isAvailable
              ? "Hết hàng"
              : hasCartItem
                ? "Cập nhật giỏ hàng"
                : "Thêm vào giỏ"}
      </Button>
    </div>
  );
}
