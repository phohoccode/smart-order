import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/shared/page-header';
import { getMyAddresses } from '@/features/customers/api';
import { createOrderAction } from '@/features/orders/actions';
import { applyPromotion } from '@/features/promotions/api';
import { getCart } from '@/features/shop/api';

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const [cart, addresses] = await Promise.all([getCart(), getMyAddresses()]);
  const defaultAddress = addresses.find((address) => address.isDefault) ?? addresses[0];
  const deliveryFee = defaultAddress ? Number(defaultAddress.deliveryZone.deliveryFee) : 0;
  const baseTotal = cart.subtotal + deliveryFee;
  const promotionCode = params.promotionCode?.trim().toUpperCase();
  let appliedPromotion: Awaited<ReturnType<typeof applyPromotion>> | null = null;
  let promotionError: string | null = null;

  if (promotionCode && cart.items.length && addresses.length) {
    try {
      appliedPromotion = await applyPromotion(promotionCode, baseTotal);
    } catch (error) {
      promotionError = error instanceof Error ? error.message : 'Promotion is invalid.';
    }
  }

  const discountAmount = appliedPromotion?.discountAmount ?? 0;
  const total = Math.max(0, baseTotal - discountAmount);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description="Choose delivery address, apply promotion, review total, and place order." title="Checkout" />
      {!cart.items.length ? <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">Cart is empty. <Link className="underline" href="/products">Browse products</Link></div> : null}
      {cart.items.length && !addresses.length ? <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">Add a delivery address before checkout. <Link className="underline" href="/profile/addresses">Manage addresses</Link></div> : null}
      {cart.items.length && addresses.length ? (
        <form action={createOrderAction} className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <input name="promotionCode" type="hidden" value={appliedPromotion?.promotion.code ?? ''} />
          <div className="space-y-4">
            <section className="rounded-lg border p-4">
              <h2 className="font-semibold">Delivery address</h2>
              <div className="mt-3 space-y-2">
                {addresses.map((address) => (
                  <label className="flex gap-3 rounded-lg border p-3 text-sm" key={address.id}>
                    <input defaultChecked={address.id === defaultAddress?.id} name="deliveryAddressId" required type="radio" value={address.id} />
                    <span><span className="block font-medium">{address.receiverName} - {address.phone}</span><span className="block text-muted-foreground">{address.addressLine}</span><span className="block text-muted-foreground">{address.deliveryZone.name} - {Number(address.deliveryZone.deliveryFee).toLocaleString()} VND</span></span>
                  </label>
                ))}
              </div>
            </section>
            <section className="rounded-lg border p-4">
              <h2 className="font-semibold">Items</h2>
              <div className="mt-3 space-y-2 text-sm">
                {cart.items.map((item) => <div className="flex justify-between gap-3" key={item.id}><span>{item.product.name} x {item.quantity}</span><span>{(Number(item.price) * item.quantity).toLocaleString()} VND</span></div>)}
              </div>
            </section>
            <section className="space-y-2 rounded-lg border p-4">
              <label className="text-sm font-medium" htmlFor="note">Note</label>
              <Textarea id="note" name="note" />
            </section>
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-5">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="promotionCodeFilter">Promotion code</label>
              <div className="flex gap-2">
                <Input defaultValue={promotionCode ?? ''} form="promotion-filter" id="promotionCodeFilter" name="promotionCode" placeholder="CODE" />
                <Button form="promotion-filter" type="submit" variant="outline">Apply</Button>
              </div>
              {appliedPromotion ? <div className="text-sm text-emerald-700">Applied {appliedPromotion.promotion.code}: -{discountAmount.toLocaleString()} VND</div> : null}
              {promotionError ? <div className="text-sm text-red-600">{promotionError}</div> : null}
            </div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{cart.subtotal.toLocaleString()} VND</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery fee</span><span>{deliveryFee.toLocaleString()} VND</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Discount</span><span>-{discountAmount.toLocaleString()} VND</span></div>
            <div className="flex justify-between border-t pt-4 font-semibold"><span>Total</span><span>{total.toLocaleString()} VND</span></div>
            <select className="h-10 w-full rounded-md border bg-background px-3 text-sm" defaultValue="CASH" name="paymentMethod"><option value="CASH">Cash</option><option value="QR">QR</option><option value="PAYOS">PayOS</option></select>
            <Button className="w-full" type="submit">Place order</Button>
            <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/cart">Back to cart</Link>
          </aside>
        </form>
      ) : null}
      <form action="/checkout" className="hidden" id="promotion-filter" />
    </div>
  );
}