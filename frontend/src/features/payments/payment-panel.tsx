import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/shared/status-badge';
import type { Order } from '@/features/orders/types';
import { createQrPaymentAction, payCashAction } from './actions';
import type { Payment } from './types';

export function PaymentPanel({ order, payments, allowCash = false }: { order: Order; payments: Payment[]; allowCash?: boolean }) {
  const latestQr = payments.find((payment) => payment.method === 'QR' || payment.method === 'PAYOS');
  const paidPayment = payments.find((payment) => payment.status === 'PAID');
  const total = Number(order.totalAmount);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4 rounded-lg border p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm text-muted-foreground">Order</div>
            <div className="text-lg font-semibold">{order.orderCode}</div>
          </div>
          <StatusBadge tone={order.paymentStatus === 'PAID' ? 'success' : 'warning'}>{order.paymentStatus}</StatusBadge>
        </div>
        <div className="text-2xl font-semibold">{total.toLocaleString()} VND</div>
        {paidPayment ? <div className="rounded-lg border p-4 text-sm text-emerald-700">Payment completed at {paidPayment.paidAt ? new Date(paidPayment.paidAt).toLocaleString() : 'unknown time'}.</div> : null}
        {!latestQr ? (
          <form action={createQrPaymentAction.bind(null, order.id)}>
            <Button type="submit">Create QR payment</Button>
          </form>
        ) : (
          <div className="space-y-4">
            {latestQr.qrCodeUrl ? <img alt="Payment QR" className="size-60 rounded-lg border object-cover" src={latestQr.qrCodeUrl} /> : null}
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>Provider ref: {latestQr.providerRef}</div>
              <div>Transaction: {latestQr.transactionId}</div>
              <div>Status: {latestQr.status}</div>
            </div>
            {latestQr.checkoutUrl ? <Link className={buttonVariants({ variant: 'outline' })} href={latestQr.checkoutUrl}>Open checkout URL</Link> : null}
          </div>
        )}
      </section>
      <aside className="h-fit space-y-4 rounded-lg border p-5">
        <div className="font-semibold">Cash payment</div>
        {allowCash ? (
          <form action={payCashAction.bind(null, order.id)} className="space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="cashReceived">Cash received</label>
              <Input id="cashReceived" min={total} name="cashReceived" required step="1000" type="number" />
            </div>
            <div className="text-sm text-muted-foreground">Change is calculated by backend after confirmation.</div>
            <Button className="w-full" type="submit">Confirm cash payment</Button>
          </form>
        ) : (
          <div className="text-sm text-muted-foreground">Cash confirmation is available for admin and staff order handling.</div>
        )}
      </aside>
    </div>
  );
}