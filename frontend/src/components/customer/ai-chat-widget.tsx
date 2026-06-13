"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { appToast } from "@/lib/toast";
import { Bot, Loader2, MessageCircle, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addToCartAction, getCartAction } from "@/features/shop/actions";
import { getCartUpdatedEventDetail } from "@/features/shop/cart-count";
import { recommendProductAction } from "@/features/ai/actions";
import type { AiRecommendationResponse } from "@/features/ai/types";
import { getErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";

export function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<AiRecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cartProductIds, setCartProductIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [addingProductIds, setAddingProductIds] = useState<Record<string, boolean>>({});
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;

    let ignore = false;
    void getCartAction()
      .then((cart) => {
        if (ignore) return;
        setCartProductIds(new Set(cart.items.map((item) => item.productId)));
        window.dispatchEvent(
          new CustomEvent("smartorder:cart-updated", {
            detail: getCartUpdatedEventDetail(cart),
          }),
        );
      })
      .catch(() => {
        if (!ignore) setCartProductIds(new Set());
      });

    return () => {
      ignore = true;
    };
  }, [open]);

  function submitRecommendation() {
    startTransition(async () => {
      setError(null);
      try {
        const data = await recommendProductAction(message);
        setResult(data);
      } catch (err) {
        const text = getErrorMessage(err) || "Không thể gợi ý sản phẩm.";
        setError(text);
        appToast.error(text);
      }
    });
  }

  function addProduct(productId: string) {
    if (addingProductIds[productId] || cartProductIds.has(productId)) return;

    setError(null);
    setAddingProductIds((value) => ({ ...value, [productId]: true }));

    void (async () => {
      try {
        const cart = await addToCartAction(productId);
        window.dispatchEvent(
          new CustomEvent("smartorder:cart-updated", {
            detail: getCartUpdatedEventDetail(cart),
          }),
        );
        setCartProductIds(new Set(cart.items.map((item) => item.productId)));
        appToast.success("Đã thêm sản phẩm vào giỏ hàng.");
      } catch (err) {
        const text =
          getErrorMessage(err) || "Không thể thêm sản phẩm vào giỏ hàng.";
        setError(text);
        appToast.error(text);
      } finally {
        setAddingProductIds((value) => {
          const next = { ...value };
          delete next[productId];
          return next;
        });
      }
    })();
  }

  return (
    <div className="fixed bottom-24 right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 md:bottom-5 md:right-5 md:max-w-[calc(100vw-2.5rem)]">
      {open ? (
        <div className="w-[360px] max-w-full overflow-hidden rounded-lg border bg-background shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2 font-medium">
              <Bot className="size-4" />
              Trợ lý thực đơn
            </div>
            <Button aria-label="Đóng trợ lý" size="icon" variant="ghost" onClick={() => setOpen(false)}>
              <X className="size-4" />
            </Button>
          </div>
          <div className="space-y-4 p-4">
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                submitRecommendation();
              }}
            >
              <Input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Đồ uống nhẹ, ít ngọt, dưới 50000"
              />
              <Button disabled={isPending || message.trim().length < 3} size="icon" type="submit">
                {isPending ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
              </Button>
            </form>

            {error ? <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}

            {result ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{result.reply}</p>
                {result.products.length ? (
                  <div className="max-h-[430px] space-y-3 overflow-y-auto pr-1">
                    {result.products.map((product) => (
                      <article key={product.id} className="grid grid-cols-[72px_1fr] gap-3 rounded-md border p-3">
                        <div
                          className="aspect-square rounded-md bg-muted bg-cover bg-center"
                          style={product.imageUrl ? { backgroundImage: `url(${product.imageUrl})` } : undefined}
                        />
                        <div className="min-w-0 space-y-2">
                          <div className="space-y-1">
                            <Link className="line-clamp-1 font-medium hover:underline" href={`/products/${product.slug}`}>
                              {product.name}
                            </Link>
                            <div className="text-xs text-muted-foreground">{product.categoryName}</div>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold">{product.price.toLocaleString("vi-VN")} VND</span>
                            <Button
                              disabled={Boolean(addingProductIds[product.id]) || cartProductIds.has(product.id)}
                              size="sm"
                              type="button"
                              variant={cartProductIds.has(product.id) ? "outline" : "default"}
                              onClick={() => addProduct(product.id)}
                            >
                              {addingProductIds[product.id] ? <Loader2 className="size-4 animate-spin" /> : <ShoppingCart className="size-4" />}
                              {addingProductIds[product.id]
                                ? "Đang thêm..."
                                : cartProductIds.has(product.id)
                                  ? "Đã thêm"
                                  : "Thêm"}
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground">{product.reason}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
                    Không có sản phẩm phù hợp đang bán.
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground">
                Nhập khẩu vị, ngân sách hoặc kiểu bữa ăn bạn muốn.
              </div>
            )}
          </div>
        </div>
      ) : null}

      <Button
        className={cn(buttonVariants(), "h-12 rounded-full px-5 shadow-lg")}
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <Minus className="size-4" /> : <MessageCircle className="size-4" />}
        Gợi ý AI
      </Button>
    </div>
  );
}
