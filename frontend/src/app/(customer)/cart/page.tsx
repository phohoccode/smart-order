import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import {
  clearCartAction,
  removeCartItemAction,
  updateCartItemQuantityAction,
} from '@/features/shop/actions';
import { getCart } from '@/features/shop/api';

export default async function CartPage() {
  const cart = await getCart();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        actions={cart.items.length ? <form action={clearCartAction}><Button type="submit" variant="outline">Clear cart</Button></form> : null}
        description="Review items, update quantities, and continue to checkout."
        title="Cart"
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
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">No image</div>
                    )}
                  </Link>
                  <div className="space-y-2">
                    <Link className="font-medium hover:underline" href={`/products/${item.product.slug}`}>{item.product.name}</Link>
                    <div className="text-sm text-muted-foreground">{item.product.category.name}</div>
                    <div className="text-sm">{Number(item.price).toLocaleString()} VND</div>
                    <div className="text-xs text-muted-foreground">Stock: {item.product.stock}</div>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <div className="font-semibold">{(Number(item.price) * item.quantity).toLocaleString()} VND</div>
                    <div className="flex items-center gap-2">
                      <form action={updateCartItemQuantityAction.bind(null, item.id, item.quantity - 1)}>
                        <Button disabled={!canDecrease} size="icon-sm" type="submit" variant="outline"><Minus className="size-4" /></Button>
                      </form>
                      <div className="flex h-8 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-medium">{item.quantity}</div>
                      <form action={updateCartItemQuantityAction.bind(null, item.id, item.quantity + 1)}>
                        <Button disabled={!canIncrease} size="icon-sm" type="submit" variant="outline"><Plus className="size-4" /></Button>
                      </form>
                    </div>
                    <form action={removeCartItemAction.bind(null, item.id)}>
                      <Button size="sm" type="submit" variant="outline"><Trash2 className="size-4" />Remove</Button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Items</span>
              <span>{cart.itemCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{cart.subtotal.toLocaleString()} VND</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{cart.subtotal.toLocaleString()} VND</span>
              </div>
              <div className="mt-2 text-xs text-muted-foreground">Delivery fee and payment method will be selected during checkout.</div>
            </div>
            <Link className={buttonVariants({ className: 'w-full' })} href="/checkout">Continue checkout</Link>
            <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/products">Continue shopping</Link>
          </aside>
        </div>
      ) : (
        <div className="rounded-lg border p-10 text-center">
          <div className="font-medium">Your cart is empty</div>
          <div className="mt-2 text-sm text-muted-foreground">Add products before continuing to checkout.</div>
          <Link className={buttonVariants({ className: 'mt-5' })} href="/products">Browse products</Link>
        </div>
      )}
    </div>
  );
}