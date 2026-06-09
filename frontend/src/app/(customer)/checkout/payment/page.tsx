import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { getMyOrders } from '@/features/orders/api';
import { getPaymentsByOrder } from '@/features/payments/api';
import { PaymentPanel } from '@/features/payments/payment-panel';

export default async function CheckoutPaymentPage() {
  const orders = await getMyOrders();
  const latest = orders[0];
  const payments = latest ? await getPaymentsByOrder(latest.id) : [];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description="Continue payment for your latest order." title="Checkout payment" />
      {latest ? <PaymentPanel order={latest} payments={payments} /> : <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">No order found. <Link className={buttonVariants({ className: 'ml-2' })} href="/products">Browse products</Link></div>}
    </div>
  );
}