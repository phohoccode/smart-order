import { PageHeader } from '@/components/shared/page-header';
import { getMyOrder } from '@/features/orders/api';
import { getPaymentsByOrder } from '@/features/payments/api';
import { PaymentPanel } from '@/features/payments/payment-panel';

export default async function OrderPaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [order, payments] = await Promise.all([getMyOrder(id), getPaymentsByOrder(id)]);
  return <div className="space-y-6"><PageHeader description="Pay by QR or review payment status." title="Payment" /><PaymentPanel order={order} payments={payments} /></div>;
}