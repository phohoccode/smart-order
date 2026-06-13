import { ForbiddenState } from '@/components/shared/forbidden-state';
import { PageHeader } from '@/components/shared/page-header';
import { getOrder } from '@/features/orders/api';
import { getPaymentsByOrder } from '@/features/payments/api';
import { PaymentPanel } from '@/features/payments/payment-panel';
import { getPublicSettings } from '@/features/settings/api';
import { hasStaffPermission } from '@/lib/staff-permissions';

export default async function StaffOrderPaymentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await hasStaffPermission('orders:manage'))) {
    return <ForbiddenState />;
  }

  const { id } = await params;
  const [order, payments, settings] = await Promise.all([
    getOrder(id),
    getPaymentsByOrder(id),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        description="Tạo thanh toán QR hoặc xác nhận thanh toán tiền mặt."
        title="Thanh toán"
      />
      <PaymentPanel order={order} payments={payments} allowCash settings={settings} />
    </div>
  );
}
