import { Banknote, CreditCard, QrCode, ReceiptText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { getLabel, paymentStatusLabel } from '@/constants/labels';
import type { Order } from '@/features/orders/types';
import type { SystemSettings } from '@/features/settings/types';
import { createQrPaymentAction, payCashAction } from './actions';
import { PaymentCheckoutButton } from './payment-checkout-button';
import { PaymentQrCode } from './payment-qr-code';
import { PaymentStatusPoller } from './payment-status-poller';
import type { Payment } from './types';

export function PaymentPanel({
  order,
  payments,
  allowCash = false,
  settings,
}: {
  order: Order;
  payments: Payment[];
  allowCash?: boolean;
  settings?: SystemSettings | null;
}) {
  const latestQr = payments.find((payment) => payment.method === 'QR' || payment.method === 'PAYOS');
  const paidPayment = payments.find((payment) => payment.status === 'PAID');
  const total = Number(order.totalAmount);
  const qrEnabled = settings?.qrPaymentEnabled ?? true;
  const cashEnabled = settings?.cashPaymentEnabled ?? true;
  const payosEnabled = settings?.payosPaymentEnabled ?? false;
  const canCreateNewPayment =
    latestQr &&
    (latestQr.status === 'CANCELLED' ||
      latestQr.status === 'FAILED' ||
      latestQr.status === 'REFUNDED');
  const qrDisabledReason = !qrEnabled
    ? 'Thanh toán QR hiện đang tạm tắt.'
    : order.paymentMethod === 'PAYOS' && !payosEnabled
      ? 'PayOS hiện đang tạm tắt.'
      : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="space-y-4 rounded-lg border p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><ReceiptText className="size-4" />Đơn hàng</div>
            <div className="text-lg font-semibold">{order.orderCode}</div>
          </div>
          <StatusBadge tone={order.paymentStatus === 'PAID' ? 'success' : 'warning'}>{getLabel(paymentStatusLabel, order.paymentStatus)}</StatusBadge>
        </div>
        <div className="flex items-center gap-2 text-2xl font-semibold"><CreditCard className="size-6 text-primary" />{total.toLocaleString()} VND</div>
        {paidPayment ? <div className="rounded-lg border p-4 text-sm text-emerald-700">Thanh toán hoàn tất lúc {paidPayment.paidAt ? new Date(paidPayment.paidAt).toLocaleString() : 'không rõ thời gian'}.</div> : null}
        {qrDisabledReason ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{qrDisabledReason}</div>
        ) : !latestQr ? (
          <ActionResultForm
            action={createQrPaymentAction.bind(null, order.id)}
            errorTitle="Không thể tạo liên kết thanh toán"
          >
            <SubmitButton loadingText="Đang tạo QR..." type="submit"><QrCode className="size-4" />Tạo thanh toán QR</SubmitButton>
          </ActionResultForm>
        ) : (
          <div className="space-y-4">
            <PaymentStatusPoller
              enabled={!allowCash && latestQr.status === 'PENDING'}
              orderId={order.id}
              successHref={`/payment/success?orderId=${encodeURIComponent(order.id)}`}
            />
            {latestQr.qrCode ? <PaymentQrCode value={latestQr.qrCode} /> : null}
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>Provider ref: {latestQr.providerRef}</div>
              <div>Transaction: {latestQr.transactionId}</div>
              <div>Trạng thái: {getLabel(paymentStatusLabel, latestQr.status)}</div>
              {latestQr.expiredAt ? (
                <div>Hết hạn: {new Date(latestQr.expiredAt).toLocaleString('vi-VN')}</div>
              ) : null}
            </div>
            <PaymentCheckoutButton payment={latestQr} />
            {canCreateNewPayment ? (
              <ActionResultForm
                action={createQrPaymentAction.bind(null, order.id)}
                errorTitle="Không thể tạo liên kết thanh toán"
              >
                <SubmitButton loadingText="Đang tạo liên kết..." type="submit">
                  <QrCode className="size-4" />
                  Tạo liên kết mới
                </SubmitButton>
              </ActionResultForm>
            ) : null}
          </div>
        )}
      </section>
      <aside className="h-fit space-y-4 rounded-lg border p-5">
        <div className="flex items-center gap-2 font-semibold"><Banknote className="size-4 text-primary" />Thanh toán tiền mặt</div>
        {!cashEnabled ? (
          <div className="text-sm text-muted-foreground">Thanh toán tiền mặt hiện đang tạm tắt.</div>
        ) : allowCash ? (
          <ActionResultForm
            action={payCashAction.bind(null, order.id)}
            className="space-y-3"
            errorTitle="Không thể xác nhận thanh toán"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="cashReceived">Tiền khách đưa</label>
              <Input id="cashReceived" min={total} name="cashReceived" required step="1000" type="number" />
            </div>
            <div className="text-sm text-muted-foreground">Tiền thừa được backend tính sau khi xác nhận.</div>
            <SubmitButton className="w-full" loadingText="Đang thanh toán..." type="submit"><Banknote className="size-4" />Xác nhận thanh toán tiền mặt</SubmitButton>
          </ActionResultForm>
        ) : (
          <div className="text-sm text-muted-foreground">Xác nhận tiền mặt dành cho admin và nhân viên xử lý đơn.</div>
        )}
      </aside>
    </div>
  );
}
