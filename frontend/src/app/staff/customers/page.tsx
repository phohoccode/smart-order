import { Users } from "lucide-react";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getPaginatedCustomers } from "@/features/customers/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

export default async function StaffCustomersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!(await hasStaffPermission("customers:manage"))) {
    return <ForbiddenState />;
  }

  const params = await searchParams;
  const customers = await getPaginatedCustomers({
    limit: Number(params.limit ?? 10) || 10,
    page: Number(params.page ?? 1) || 1,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh danh sách khách hàng và trạng thái VIP."
        icon={Users}
        title="Khách hàng"
      />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Khách hàng</th>
                  <th className="px-4 py-3 font-medium">Liên hệ</th>
                  <th className="px-4 py-3 font-medium">Đơn hàng</th>
                  <th className="px-4 py-3 font-medium">VIP</th>
                </tr>
              </thead>
              <tbody>
                {customers.items.map((customer) => (
                  <tr className="border-t" key={customer.id}>
                    <td className="px-4 py-3 font-medium">{customer.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div>{customer.email ?? "Không có email"}</div>
                      <div>{customer.phone ?? "Không có số điện thoại"}</div>
                    </td>
                    <td className="px-4 py-3">
                      {customer.customerProfile?.totalOrders ?? customer._count?.orders ?? 0}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge tone={customer.isVip ? "success" : "neutral"}>
                        {customer.isVip ? "VIP" : "Thường"}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
                {!customers.items.length ? (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={4}>
                      Chưa có khách hàng.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      <AdminPagination
        itemLabel="khách hàng"
        limit={customers.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={customers.meta.page}
        total={customers.meta.total}
        totalPages={customers.meta.totalPages}
      />
    </div>
  );
}
