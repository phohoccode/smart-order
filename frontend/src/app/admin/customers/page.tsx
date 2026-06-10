import Link from 'next/link';
import { Eye } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { updateCustomerVipAction } from '@/features/customers/actions';
import { getCustomers } from '@/features/customers/api';

export default async function AdminCustomerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const customers = await getCustomers(params.vip);

  return (
    <div className="space-y-6">
      <PageHeader description="Manage customer profiles, VIP status, addresses, and purchase history." title="Khách hàng" />
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select className="h-11 w-48 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={params.vip ?? ''} name="vip">
          <option value="">Tất cả khách hàng</option>
          <option value="true">Chỉ VIP</option>
          <option value="false">Không VIP</option>
        </select>
        <SubmitButton loadingText="Đang lọc..." type="submit">Lọc</SubmitButton>
      </form>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Khách hàng</th>
              <th className="px-4 py-3 font-medium">Liên hệ</th>
              <th className="px-4 py-3 font-medium">Đơn hàng</th>
              <th className="px-4 py-3 font-medium">Spent</th>
              <th className="px-4 py-3 font-medium">VIP</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr className="border-t" key={customer.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{customer.name}</div>
                  <div className="text-xs text-muted-foreground">Joined {new Date(customer.createdAt).toLocaleDateString()}</div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  <div>{customer.email ?? 'No email'}</div>
                  <div>{customer.phone ?? 'No phone'}</div>
                </td>
                <td className="px-4 py-3">{customer.customerProfile?.totalOrder ?? customer._count?.orders ?? 0}</td>
                <td className="px-4 py-3">{Number(customer.customerProfile?.totalSpent ?? 0).toLocaleString()} VND</td>
                <td className="px-4 py-3"><StatusBadge tone={customer.isVip ? 'warning' : 'neutral'}>{customer.isVip ? 'VIP' : 'Standard'}</StatusBadge></td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-2">
                    <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/admin/customers/${customer.id}`}><Eye className="size-4" />Xem</Link>
                    <form action={updateCustomerVipAction.bind(null, customer.id, !customer.isVip)}>
                      <SubmitButton loadingText="Đang cập nhật..." size="sm" type="submit" variant="outline">{customer.isVip ? 'Bỏ VIP' : 'Đánh dấu VIP'}</SubmitButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!customers.length ? (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={6}>Chưa có khách hàng.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}



