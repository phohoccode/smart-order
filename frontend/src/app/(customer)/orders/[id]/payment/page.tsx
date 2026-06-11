import { PageHeader } from '@/components/shared/page-header';
import { getMyOrder } from '@/features/orders/api';
import { getPaymentsByOrder } from '@/features/payments/api';
import { PaymentPanel } from '@/features/payments/payment-panel';
import { getPublicSettings } from '@/features/settings/api';
import { requireCustomerSession } from '@/lib/server-route-guards';

export default async function OrderPaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireCustomerSession(`/orders/${id}/payment`);
  const [order, payments, settings] = await Promise.all([
    getMyOrder(id),
    getPaymentsByOrder(id),
    getPublicSettings().catch(() => null),
  ]);
  return <div className="space-y-6"><PageHeader description="Thanh toán bằng QR hoặc xem trạng thái thanh toán." title="Thanh toán" /><PaymentPanel order={order} payments={payments} settings={settings} /></div>;
}


