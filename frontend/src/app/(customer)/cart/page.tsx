import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { ConfirmDeleteDialog } from '@/components/shared/confirm-delete-dialog';
import { PageHeader } from '@/components/shared/page-header';
import { SubmitButton } from '@/components/shared/loading-button';
import {
  clearCartFormAction,
  removeCartItemFormAction,
  updateCartItemQuantityFormAction,
} from '@/features/shop/actions';
import { getCurrentCart } from '@/services/cart.service';
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function CartPage() {
  await requireCustomerSession('/cart');
  const cart = await getCurrentCart();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        actions={
          cart.items.length ? (
            <ConfirmDeleteDialog
              action={clearCartFormAction}
              description="Bạn có chắc chắn muốn xoá toàn bộ giỏ hàng không?"
              loadingText="Đang xoá..."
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
        title="Giỏ hàng"
      />
      {cart.items.length ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-3">
            {cart.items.map((item) => {
              const imageUrl = item.product.images[0]?.imageUrl;
              const canDecrease = item.quantity > 1;
              const canIncrease = item.quantity < item.product.stock;

              return (
                <div className="grid gap-4 rounded-lg border p-4 md:grid-cols-[112px_1fr_auto]" key={item.id}>
                  <Link className="block aspect-square overflow-hidden rounded-md bg-muted" href={`/products/${item.product.slug}`}>
                    {imageUrl ? (
                      <img alt={item.product.name} className="h-full w-full object-cover" src={imageUrl} />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Chưa có ảnh</div>
                    )}
                  </Link>
                  <div className="space-y-2">
                    <Link className="font-medium hover:underline" href={`/products/${item.product.slug}`}>{item.product.name}</Link>
                    <div className="text-sm text-muted-foreground">{item.product.category.name}</div>
                    <div className="text-sm">{Number(item.price).toLocaleString()} VND</div>
                    <div className="text-xs text-muted-foreground">Tồn kho: {item.product.stock}</div>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="font-semibold">{(Number(item.price) * item.quantity).toLocaleString()} VND</div>
                    <div className="flex items-center gap-2">
                      <form action={updateCartItemQuantityFormAction.bind(null, item.id, item.quantity - 1)}>
                        <SubmitButton disabled={!canDecrease} loadingText="" size="icon-sm" type="submit" variant="outline"><Minus className="size-4" /></SubmitButton>
                      </form>
                      <div className="flex h-8 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium">{item.quantity}</div>
                      <form action={updateCartItemQuantityFormAction.bind(null, item.id, item.quantity + 1)}>
                        <SubmitButton disabled={!canIncrease} loadingText="" size="icon-sm" type="submit" variant="outline"><Plus className="size-4" /></SubmitButton>
                      </form>
                    </div>
                    <ConfirmDeleteDialog
                      action={removeCartItemFormAction.bind(null, item.id)}
                      description="Bạn có chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng không?"
                      loadingText="Đang xoá..."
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
              <span className="text-muted-foreground">Sản phẩm</span>
              <span>{cart.itemCount}</span>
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
              <div className="mt-2 text-xs text-muted-foreground">Phí giao hàng và phương thức thanh toán sẽ được chọn ở bước đặt hàng.</div>
            </div>
            <Link className={buttonVariants({ className: 'w-full' })} href="/checkout">Tiếp tục đặt hàng</Link>
            <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/products">Tiếp tục mua hàng</Link>
          </aside>
        </div>
      ) : (
        <div className="rounded-lg border p-10 text-center">
          <div className="font-medium">Giỏ hàng đang trống</div>
          <div className="mt-2 text-sm text-muted-foreground">Hãy thêm sản phẩm trước khi đặt hàng.</div>
          <Link className={buttonVariants({ className: 'mt-5' })} href="/products">Xem sản phẩm</Link>
        </div>
      )}
    </div>
  );
}





