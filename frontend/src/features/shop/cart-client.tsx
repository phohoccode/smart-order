"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Cart } from "./types";
import { useOptimisticCart } from "./use-optimistic-cart";

function formatCurrency(value: number | string) {
  const amount = typeof value === "number" ? value : Number(value);
  return `${amount.toLocaleString("vi-VN")} VND`;
}

export function CartClient({
  checkoutDisabledReason,
  initialCart,
}: {
  checkoutDisabledReason?: string | null;
  initialCart: Cart;
}) {
  const router = useRouter();
  const {
    cart,
    clearCart,
    flushPendingUpdates,
    removeItem,
    updateQuantity,
  } = useOptimisticCart(initialCart);

  async function goToCheckout(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();

    const canContinue = await flushPendingUpdates();
    if (canContinue) router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Giỏ hàng" }]}
      />
      <PageHeader
        actions={
          cart.items.length ? (
            <ConfirmDeleteDialog
              cancelText="Huỷ"
              confirmText="Xoá"
              description="Bạn có chắc chắn muốn xoá toàn bộ giỏ hàng không?"
              loadingText="Đang xoá..."
              onConfirm={clearCart}
              successText="Đã xoá toàn bộ giỏ hàng."
              title="Xác nhận xoá"
              trigger={
                <Button type="button" variant="outline">
                  <Trash2 className="size-4" />
                  Xoá giỏ hàng
                </Button>
              }
            />
          ) : null
        }
        description="Kiểm tra món, cập nhật số lượng và tiếp tục thanh toán."
        icon={ShoppingCart}
        title="Giỏ hàng"
      />
      {checkoutDisabledReason ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {checkoutDisabledReason} Bạn có thể chỉnh sửa giỏ hàng, nhưng chưa
          thể tiếp tục đặt hàng.
        </div>
      ) : null}
      {cart.items.length ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-3">
            {cart.items.map((item) => {
              const imageUrl = item.product.images[0]?.imageUrl;
              const canDecrease = item.quantity > 1;
              const canIncrease = item.quantity < item.product.stock;

              return (
                <div
                  className="grid gap-4 rounded-lg border p-4 md:grid-cols-[112px_1fr_auto]"
                  key={item.id}
                >
                  <Link
                    className="relative block aspect-square overflow-hidden rounded-md bg-muted"
                    href={`/products/${item.product.slug}`}
                  >
                    {imageUrl ? (
                      <Image
                        alt={item.product.name}
                        className="object-cover"
                        fill
                        sizes="112px"
                        src={imageUrl}
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        Chưa có ảnh
                      </div>
                    )}
                  </Link>
                  <div className="space-y-2">
                    <Link
                      className="font-medium hover:underline"
                      href={`/products/${item.product.slug}`}
                    >
                      {item.product.name}
                    </Link>
                    <div className="text-sm text-muted-foreground">
                      {item.product.category.name}
                    </div>
                    <div className="text-sm">{formatCurrency(item.price)}</div>
                    <div className="text-xs text-muted-foreground">
                      Tồn kho: {item.product.stock}
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="font-semibold">
                      {formatCurrency(Number(item.price) * item.quantity)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        aria-label="Giảm số lượng"
                        disabled={!canDecrease}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        size="icon-sm"
                        type="button"
                        variant="outline"
                      >
                        <Minus className="size-4" />
                      </Button>
                      <input
                        aria-label={`Số lượng ${item.product.name}`}
                        className="h-8 w-16 rounded-md border bg-card px-2 text-center text-sm font-medium outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20"
                        disabled={item.product.stock <= 0}
                        max={item.product.stock}
                        min={1}
                        onChange={(event) =>
                          updateQuantity(item.id, Number(event.target.value))
                        }
                        type="number"
                        value={item.quantity}
                      />
                      <Button
                        aria-label="Tăng số lượng"
                        disabled={!canIncrease}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        size="icon-sm"
                        type="button"
                        variant="outline"
                      >
                        <Plus className="size-4" />
                      </Button>
                    </div>
                    <ConfirmDeleteDialog
                      cancelText="Huỷ"
                      confirmText="Xoá"
                      description="Bạn có chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng không?"
                      loadingText="Đang xoá..."
                      onConfirm={() => removeItem(item.id)}
                      successText="Đã xoá sản phẩm khỏi giỏ hàng."
                      title="Xác nhận xoá"
                      trigger={
                        <Button size="sm" type="button" variant="outline">
                          <Trash2 className="size-4" />
                          Xoá
                        </Button>
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Số sản phẩm</span>
              <span>{cart.items.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tổng số lượng</span>
              <span>{cart.itemCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tạm tính</span>
              <span>{formatCurrency(cart.subtotal)}</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between font-semibold">
                <span>Tổng cộng</span>
                <span>{formatCurrency(cart.subtotal)}</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">
                Phí giao hàng và phương thức thanh toán sẽ được chọn ở bước đặt
                hàng.
              </div>
            </div>
            {checkoutDisabledReason ? (
              <span
                aria-disabled="true"
                className={cn(
                  buttonVariants({ className: "w-full" }),
                  "pointer-events-none opacity-60",
                )}
              >
                Tạm ngừng đặt hàng
              </span>
            ) : (
              <Link
                className={buttonVariants({ className: "w-full" })}
                href="/checkout"
                onClick={goToCheckout}
              >
                Tiếp tục đặt hàng
              </Link>
            )}
            <Link
              className={buttonVariants({
                className: "w-full",
                variant: "outline",
              })}
              href="/products"
            >
              Tiếp tục mua hàng
            </Link>
          </aside>
        </div>
      ) : (
        <div className="rounded-lg border p-10 text-center">
          <div className="font-medium">Giỏ hàng đang trống</div>
          <div className="mt-2 text-sm text-muted-foreground">
            Hãy thêm sản phẩm trước khi đặt hàng.
          </div>
          <Link
            className={buttonVariants({ className: "mt-5" })}
            href="/products"
          >
            Xem sản phẩm
          </Link>
        </div>
      )}
    </div>
  );
}
