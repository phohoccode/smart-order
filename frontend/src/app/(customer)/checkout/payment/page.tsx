import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { getMyOrders } from '@/features/orders/api';
import { getPaymentsByOrder } from '@/features/payments/api';
import { PaymentPanel } from '@/features/payments/payment-panel';
import { getPublicSettings } from '@/features/settings/api';
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function CheckoutPaymentPage() {
  await requireCustomerSession('/checkout/payment');
  const orders = await getMyOrders();
  const latest = orders[0];
  const [payments, settings] = await Promise.all([
    latest ? getPaymentsByOrder(latest.id) : Promise.resolve([]),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description="Tiếp tục thanh toán cho đơn hàng gần nhất." title="Thanh toán đơn hàng" />
      {latest ? <PaymentPanel order={latest} payments={payments} settings={settings} /> : <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">Không tìm thấy đơn hàng. <Link className={buttonVariants({ className: 'ml-2' })} href="/products">Xem sản phẩm</Link></div>}
    </div>
  );
}


