import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { updateCustomerAction, updateCustomerVipAction } from '@/features/customers/actions';
import { getCustomer, getCustomerOrders } from '@/features/customers/api';
import { CustomerProfileForm } from '@/features/customers/customer-profile-form';
import { Button } from '@/components/ui/button';

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [customer, orders] = await Promise.all([getCustomer(id), getCustomerOrders(id)]);

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <form action={updateCustomerVipAction.bind(null, customer.id, !customer.isVip)}>
            <Button type="submit" variant="outline">{customer.isVip ? 'Remove VIP' : 'Mark VIP'}</Button>
          </form>
        }
        description="Review profile, addresses, and order history."
        title={customer.name}
      />
      <div className="flex flex-wrap gap-2 text-sm">
        <StatusBadge tone={customer.isVip ? 'warning' : 'neutral'}>{customer.isVip ? 'VIP' : 'Standard'}</StatusBadge>
        <StatusBadge>{customer.status}</StatusBadge>
      </div>
      <CustomerProfileForm customer={customer} action={updateCustomerAction.bind(null, customer.id)} />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Addresses</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {customer.addresses.map((address) => (
            <div className="rounded-lg border p-4 text-sm" key={address.id}>
              <div className="flex items-center justify-between gap-3">
                <div className="font-medium">{address.receiverName}</div>
                {address.isDefault ? <StatusBadge tone="success">Default</StatusBadge> : null}
              </div>
              <div className="mt-2 text-muted-foreground">{address.phone}</div>
              <div className="text-muted-foreground">{address.addressLine}</div>
              <div className="mt-2">{address.deliveryZone.name} - {Number(address.deliveryZone.deliveryFee).toLocaleString()} VND</div>
            </div>
          ))}
          {!customer.addresses.length ? <div className="rounded-lg border p-6 text-sm text-muted-foreground">No addresses found.</div> : null}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Order history</h2>
        <div className="overflow-hidden rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Code</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Payment</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr className="border-t" key={order.id}>
                  <td className="px-4 py-3 font-medium">{order.orderCode}</td>
                  <td className="px-4 py-3">{order.status}</td>
                  <td className="px-4 py-3">{order.paymentStatus}</td>
                  <td className="px-4 py-3">{Number(order.totalAmount).toLocaleString()} VND</td>
                  <td className="px-4 py-3">{new Date(order.createdAt).toLocaleString()}</td>
                </tr>
              ))}
              {!orders.length ? (
                <tr>
                  <td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>No orders found.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}