import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { getOrder } from "@/features/orders/api";
import { getPaymentsByOrder } from "@/features/payments/api";
import { PaymentPanel } from "@/features/payments/payment-panel";
import { getPublicSettings } from "@/features/settings/api";

export default async function AdminOrderPaymentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [order, payments, settings] = await Promise.all([
    getOrder(id),
    getPaymentsByOrder(id),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo thanh toán QR hoặc xác nhận thanh toán tiền mặt."
        title="Thanh toán"
      />
      <PaymentPanel order={order} payments={payments} allowCash settings={settings} />
    </AdminPage>
  );
}
