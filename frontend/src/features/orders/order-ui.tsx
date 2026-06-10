import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { cancelOrderAction, cancelOrderItemAction, updateOrderStatusAction } from './actions';
import type { Order, OrderStatus } from './types';

const statuses: OrderStatus[] = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERING', 'COMPLETED', 'CANCELLED'];

export function orderTone(status: OrderStatus) {
  if (status === 'COMPLETED') return 'success';
  if (status === 'CANCELLED') return 'danger';
  if (status === 'PENDING') return 'warning';
  return 'info';
}

export function OrderTable({ orders, basePath, showCustomer = false }: { orders: Order[]; basePath: string; showCustomer?: boolean }) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Code</th>
            {showCustomer ? <th className="px-4 py-3 font-medium">Khách hàng</th> : null}
            <th className="px-4 py-3 font-medium">Trạng thái</th>
            <th className="px-4 py-3 font-medium">Thanh toán</th>
            <th className="px-4 py-3 font-medium">Total</th>
            <th className="px-4 py-3 font-medium">Ngày tạo</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr className="border-t" key={order.id}>
              <td className="px-4 py-3 font-medium">{order.orderCode}</td>
              {showCustomer ? <td className="px-4 py-3">{order.customer?.name ?? order.customerName ?? '-'}</td> : null}
              <td className="px-4 py-3"><StatusBadge tone={orderTone(order.status)}>{order.status}</StatusBadge></td>
              <td className="px-4 py-3">{order.paymentStatus}</td>
              <td className="px-4 py-3">{Number(order.totalAmount).toLocaleString()} VND</td>
              <td className="px-4 py-3">{new Date(order.createdAt).toLocaleString()}</td>
              <td className="px-4 py-3 text-right"><Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`${basePath}/${order.id}`}>Xem</Link></td>
            </tr>
          ))}
          {!orders.length ? <tr><td className="px-4 py-10 text-center text-muted-foreground" colSpan={showCustomer ? 7 : 6}>Chưa có đơn hàng.</td></tr> : null}
        </tbody>
      </table>
    </div>
  );
}

export function OrderDetail({ order, staffMode = false }: { order: Order; staffMode?: boolean }) {
  const canCancel = ['PENDING', 'CONFIRMED'].includes(order.status);
  const paymentHref = staffMode ? `${order.id}/payment` : `/orders/${order.id}/payment`;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Trạng thái</div><div className="mt-2"><StatusBadge tone={orderTone(order.status)}>{order.status}</StatusBadge></div></div>
        <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Thanh toán</div><div className="mt-2 font-medium">{order.paymentMethod ?? '-'} / {order.paymentStatus}</div></div>
        <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Total</div><div className="mt-2 font-semibold">{Number(order.totalAmount).toLocaleString()} VND</div></div>
        <div className="rounded-lg border p-4"><div className="text-sm text-muted-foreground">Thao tác thanh toán</div><Link className={buttonVariants({ className: 'mt-2', size: 'sm', variant: 'outline' })} href={paymentHref}>Mở thanh toán</Link></div>
      </section>
      {staffMode ? (
        <form action={updateOrderStatusAction.bind(null, order.id)} className="grid gap-3 rounded-lg border p-4 md:grid-cols-[220px_1fr_auto]">
          <select className="h-11 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={order.status} name="status">
            {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <Input name="note" placeholder="Status note" />
          <SubmitButton loadingText="Đang cập nhật..." type="submit">Cập nhật trạng thái</SubmitButton>
        </form>
      ) : null}
      <section className="rounded-lg border p-4 text-sm">
        <h2 className="font-semibold">Giao hàng</h2>
        <div className="mt-3 space-y-1 text-muted-foreground">
          <div>{order.receiverName ?? order.customerName} - {order.receiverPhone ?? order.customerPhone}</div>
          <div>{order.deliveryAddressText}</div>
          <div>{order.deliveryZoneName}</div>
          {order.note ? <div>Ghi chú: {order.note}</div> : null}
        </div>
      </section>
      <section className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left"><tr><th className="px-4 py-3">Item</th><th className="px-4 py-3">SL</th><th className="px-4 py-3">Giá</th><th className="px-4 py-3">Trạng thái</th>{staffMode ? <th className="px-4 py-3">Hủy</th> : null}</tr></thead>
          <tbody>
            {order.items.map((item) => (
              <tr className="border-t" key={item.id}>
                <td className="px-4 py-3 font-medium">{item.productName}</td>
                <td className="px-4 py-3">{item.quantity}</td>
                <td className="px-4 py-3">{Number(item.price).toLocaleString()} VND</td>
                <td className="px-4 py-3">{item.status}{item.cancelReason ? ` - ${item.cancelReason}` : ''}</td>
                {staffMode ? <td className="px-4 py-3">{item.status === 'ACTIVE' ? <form action={cancelOrderItemAction.bind(null, order.id, item.id)} className="flex gap-2"><Input className="h-9" name="reason" placeholder="Lý do" required /><SubmitButton loadingText="Đang hủy..." size="sm" type="submit" variant="outline">Hủy món</SubmitButton></form> : null}</td> : null}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Timeline</h2>
        <div className="space-y-2">
          {order.histories.map((history) => <div className="rounded-lg border p-3 text-sm" key={history.id}><div className="font-medium">{history.action}</div><div className="text-muted-foreground">{new Date(history.createdAt).toLocaleString()} {history.newStatus ? `- ${history.newStatus}` : ''}</div>{history.note ? <div className="text-muted-foreground">{history.note}</div> : null}</div>)}
        </div>
      </section>
      {canCancel ? <form action={cancelOrderAction.bind(null, order.id)} className="flex gap-2 rounded-lg border p-4"><Input name="reason" placeholder="Lý do hủy" /><SubmitButton loadingText="Đang hủy..." type="submit" variant="outline">Hủy đơn</SubmitButton></form> : null}
    </div>
  );
}

