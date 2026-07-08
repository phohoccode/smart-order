import Link from "next/link";
import { Eye, UserRound } from "lucide-react";

import { AdminCustomerFilterForm } from "@/components/admin/admin-filter-forms";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { PageHeader } from "@/components/shared/page-header";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getLabel, userStatusLabel } from "@/constants/labels";
import { updateCustomerVipAction } from "@/features/customers/actions";
import { getPaginatedCustomers } from "@/features/customers/api";

export default async function AdminCustomerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 10) || 10;
  const customers = await getPaginatedCustomers({
    limit,
    page,
    vip: params.vip,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        icon={UserRound}
        description="Quản lý hồ sơ khách hàng, trạng thái VIP, địa chỉ và lịch sử mua hàng."
        title="Khách hàng"
      />
      <AdminCustomerFilterForm initialVip={params.vip ?? ""} />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Khách hàng</th>
              <th className="px-4 py-3 font-medium">Liên hệ</th>
              <th className="px-4 py-3 font-medium">Đơn hàng</th>
              <th className="px-4 py-3 font-medium">Đã tiêu</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 font-medium">VIP</th>
              <th className="px-4 py-3 text-right font-medium">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {customers.items.map((customer) => (
              <tr className="border-t" key={customer.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{customer.name}</div>
                  <div className="text-xs text-muted-foreground">
                    Tham gia {new Date(customer.createdAt).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  <div>{customer.email ?? "Không có email"}</div>
                  <div>{customer.phone ?? "Không có số điện thoại"}</div>
                </td>
                <td className="px-4 py-3">
                  {customer.customerProfile?.totalOrder ??
                    customer._count?.orders ??
                    0}
                </td>
                <td className="px-4 py-3">
                  {Number(
                    customer.customerProfile?.totalSpent ?? 0,
                  ).toLocaleString()}{" "}
                  VND
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    tone={customer.status === "ACTIVE" ? "success" : "neutral"}
                  >
                    {getLabel(userStatusLabel, customer.status)}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge tone={customer.isVip ? "warning" : "neutral"}>
                    {customer.isVip ? "VIP" : "Thường"}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-2">
                    <Link
                      className={buttonVariants({
                        size: "sm",
                        variant: "outline",
                      })}
                      href={`/admin/customers/${customer.id}`}
                    >
                      <Eye className="size-4" />
                      Xem
                    </Link>
                    <ActionResultForm
                      action={updateCustomerVipAction.bind(
                        null,
                        customer.id,
                        !customer.isVip,
                      )}
                      errorTitle="Không thể cập nhật khách hàng"
                    >
                      <SubmitButton
                        loadingText="Đang cập nhật..."
                        size="sm"
                        type="submit"
                        variant="outline"
                      >
                        {customer.isVip ? "Bỏ VIP" : "Đánh dấu VIP"}
                      </SubmitButton>
                    </ActionResultForm>
                  </div>
                </td>
              </tr>
            ))}
            {!customers.items.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={7}
                >
                  Chưa có khách hàng.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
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
