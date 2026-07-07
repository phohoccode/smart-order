import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { PageHeader } from "@/components/shared/page-header";
import {
  CartQuantityButton,
  ClearCartButton,
  RemoveCartItemButton,
} from "@/features/shop/cart-controls";
import {
  getCartDistinctItemCount,
  getCartTotalQuantity,
} from "@/features/shop/cart-count";
import { getPublicSettings } from "@/features/settings/api";
import { getOrderingDisabledReason } from "@/features/settings/settings-ui";
import { getCurrentCart } from "@/services/cart.service";
import { requireCustomerSession } from "@/lib/server-route-guards";
import { cn } from "@/lib/utils";

import { noIndexMetadata } from "@/lib/seo";
export const metadata: Metadata = noIndexMetadata("Giỏ hàng", "Quản lý sản phẩm trong giỏ hàng trước khi đặt món.");

export default async function CartPage() {
  await requireCustomerSession("/cart");
  const [cart, settings] = await Promise.all([
    getCurrentCart(),
    getPublicSettings().catch(() => null),
  ]);
  const cartItemCount = getCartDistinctItemCount(cart);
  const cartTotalQuantity = getCartTotalQuantity(cart);
  const orderingDisabledReason = getOrderingDisabledReason(settings);
  const deliveryDisabledReason =
    settings && !settings.deliveryEnabled
      ? "Cửa hàng hiện đang tạm tắt giao hàng."
      : null;
  const checkoutDisabledReason =
    orderingDisabledReason ?? deliveryDisabledReason;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Giỏ hàng" }]}
      />
      <PageHeader
        actions={cart.items.length ? <ClearCartButton /> : null}
        description="Kiểm tra món, cập nhật số lượng và tiếp tục thanh toán."
        title="Giỏ hàng"
        icon={ShoppingCart}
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
                    <div className="text-sm">
                      {Number(item.price).toLocaleString()} VND
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Tồn kho: {item.product.stock}
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="font-semibold">
                      {(Number(item.price) * item.quantity).toLocaleString()}{" "}
                      VND
                    </div>
                    <div className="flex items-center gap-2">
                      <CartQuantityButton
                        disabled={!canDecrease}
                        itemId={item.id}
                        nextQuantity={item.quantity - 1}
                        type="decrease"
                      />
                      <div className="flex h-8 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium">
                        {item.quantity}
                      </div>
                      <CartQuantityButton
                        disabled={!canIncrease}
                        itemId={item.id}
                        nextQuantity={item.quantity + 1}
                        type="increase"
                      />
                    </div>
                    <RemoveCartItemButton itemId={item.id} />
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Số sản phẩm</span>
              <span>{cartItemCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tổng số lượng</span>
              <span>{cartTotalQuantity}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Tạm tính</span>
              <span>{cart.subtotal.toLocaleString()} VND</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between font-semibold">
                <span>Tổng cộng</span>
                <span>{cart.subtotal.toLocaleString()} VND</span>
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

