import Link from 'next/link';
import { Banknote, FileText, MapPin, ReceiptText, TicketPercent } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/shared/page-header';
import { OneShotSubmitButton, SubmitButton } from '@/components/shared/loading-button';
import { getMyAddresses } from '@/features/customers/api';
import { createOrderAction } from '@/features/orders/actions';
import { applyPromotion } from '@/features/promotions/api';
import { getCart } from '@/features/shop/api';
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireCustomerSession('/checkout');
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
      promotionError = error instanceof Error ? error.message : 'Mã khuyến mãi không hợp lệ.';
    }
  }

  const discountAmount = appliedPromotion?.discountAmount ?? 0;
  const total = Math.max(0, baseTotal - discountAmount);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description="Chọn địa chỉ giao hàng, áp dụng khuyến mãi và kiểm tra tổng tiền trước khi đặt hàng." icon={ReceiptText} title="Thanh toán" />
      {!cart.items.length ? <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">Giỏ hàng đang trống. <Link className="underline" href="/products">Xem sản phẩm</Link></div> : null}
      {cart.items.length && !addresses.length ? <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">Hãy thêm địa chỉ giao hàng trước khi đặt hàng. <Link className="underline" href="/profile/addresses">Quản lý địa chỉ</Link></div> : null}
      {cart.items.length && addresses.length ? (
        <form action={createOrderAction} className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <input name="promotionCode" type="hidden" value={appliedPromotion?.promotion.code ?? ''} />
          <div className="space-y-4">
            <section className="rounded-lg border p-4">
              <h2 className="flex items-center gap-2 font-semibold"><MapPin className="size-4 text-primary" />Địa chỉ giao hàng</h2>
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
              <h2 className="flex items-center gap-2 font-semibold"><ReceiptText className="size-4 text-primary" />Sản phẩm</h2>
              <div className="mt-3 space-y-2 text-sm">
                {cart.items.map((item) => <div className="flex justify-between gap-3" key={item.id}><span>{item.product.name} x {item.quantity}</span><span>{(Number(item.price) * item.quantity).toLocaleString()} VND</span></div>)}
              </div>
            </section>
            <section className="space-y-2 rounded-lg border p-4">
              <label className="flex items-center gap-2 text-sm font-medium" htmlFor="note"><FileText className="size-4 text-muted-foreground" />Ghi chú</label>
              <Textarea id="note" name="note" />
            </section>
          </div>
          <aside className="h-fit space-y-4 rounded-lg border p-5">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium" htmlFor="promotionCodeLoc"><TicketPercent className="size-4 text-muted-foreground" />Mã khuyến mãi</label>
              <div className="flex gap-2">
                <Input defaultValue={promotionCode ?? ''} form="promotion-filter" id="promotionCodeLoc" name="promotionCode" placeholder="CODE" />
                <OneShotSubmitButton form="promotion-filter" loadingText="Đang áp dụng..." type="submit" variant="outline">Áp dụng</OneShotSubmitButton>
              </div>
              {appliedPromotion ? <div className="text-sm text-emerald-700">Đã áp dụng {appliedPromotion.promotion.code}: -{discountAmount.toLocaleString()} VND</div> : null}
              {promotionError ? <div className="text-sm text-red-600">{promotionError}</div> : null}
            </div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tạm tính</span><span>{cart.subtotal.toLocaleString()} VND</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Phí giao hàng</span><span>{deliveryFee.toLocaleString()} VND</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Giảm giá</span><span>-{discountAmount.toLocaleString()} VND</span></div>
            <div className="flex justify-between border-t pt-4 font-semibold"><span className="flex items-center gap-2"><ReceiptText className="size-4 text-primary" />Tổng cộng</span><span>{total.toLocaleString()} VND</span></div>
            <label className="sr-only" htmlFor="paymentMethod">Phương thức thanh toán</label>
            <select className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm" defaultValue="CASH" id="paymentMethod" name="paymentMethod"><option value="CASH">Tiền mặt</option><option value="QR">QR</option><option value="PAYOS">PayOS</option></select>
            <SubmitButton className="w-full" loadingText="Đang tạo đơn..." type="submit"><Banknote className="size-4" />Đặt hàng</SubmitButton>
            <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/cart">Quay lại giỏ hàng</Link>
          </aside>
        </form>
      ) : null}
      <form action="/checkout" className="hidden" id="promotion-filter" />
    </div>
  );
}
