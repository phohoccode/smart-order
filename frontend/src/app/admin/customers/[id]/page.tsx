import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  getLabel,
  orderStatusLabel,
  paymentStatusLabel,
  userStatusLabel,
} from "@/constants/labels";
import {
  updateCustomerAction,
  updateCustomerVipAction,
} from "@/features/customers/actions";
import { getCustomer, getCustomerOrder } from "@/features/customers/api";
import { CustomerProfileForm } from "@/features/customers/customer-profile-form";

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [customer, orders] = await Promise.all([
    getCustomer(id),
    getCustomerOrder(id),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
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
              type="submit"
              variant="outline"
            >
              {customer.isVip ? "Bỏ VIP" : "Đánh dấu VIP"}
            </SubmitButton>
          </ActionResultForm>
        }
        description="Xem hồ sơ, địa chỉ và lịch sử đơn hàng của khách hàng."
        title={customer.name}
      />
      <div className="flex flex-wrap gap-2 text-sm">
        <StatusBadge tone={customer.isVip ? "warning" : "neutral"}>
          {customer.isVip ? "VIP" : "Thường"}
        </StatusBadge>
        <StatusBadge>{getLabel(userStatusLabel, customer.status)}</StatusBadge>
      </div>
      <CustomerProfileForm
        action={updateCustomerAction.bind(null, customer.id)}
        customer={customer}
      />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Địa chỉ</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {customer.addresses.map((address) => (
            <div className="rounded-lg border p-4 text-sm" key={address.id}>
              <div className="flex items-center justify-between gap-3">
                <div className="font-medium">{address.receiverName}</div>
                {address.isDefault ? (
                  <StatusBadge tone="success">Mặc định</StatusBadge>
                ) : null}
              </div>
              <div className="mt-2 text-muted-foreground">{address.phone}</div>
              <div className="text-muted-foreground">{address.addressLine}</div>
              <div className="mt-2">
                {address.deliveryZone.name} -{" "}
                {Number(address.deliveryZone.deliveryFee).toLocaleString(
                  "vi-VN",
                )}{" "}
                VND
              </div>
            </div>
          ))}
          {!customer.addresses.length ? (
            <div className="rounded-lg border p-6 text-sm text-muted-foreground">
              Chưa có địa chỉ.
            </div>
          ) : null}
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Lịch sử đơn hàng</h2>
        <div className="overflow-hidden rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Mã đơn</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
                <th className="px-4 py-3 font-medium">Thanh toán</th>
                <th className="px-4 py-3 font-medium">Tổng tiền</th>
                <th className="px-4 py-3 font-medium">Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr className="border-t" key={order.id}>
                  <td className="px-4 py-3 font-medium">{order.orderCode}</td>
                  <td className="px-4 py-3">
                    {getLabel(orderStatusLabel, order.status)}
                  </td>
                  <td className="px-4 py-3">
                    {getLabel(paymentStatusLabel, order.paymentStatus)}
                  </td>
                  <td className="px-4 py-3">
                    {Number(order.totalAmount).toLocaleString("vi-VN")} VND
                  </td>
                  <td className="px-4 py-3">
                    {new Date(order.createdAt).toLocaleString("vi-VN")}
                  </td>
                </tr>
              ))}
              {!orders.length ? (
                <tr>
                  <td
                    className="px-4 py-10 text-center text-muted-foreground"
                    colSpan={5}
                  >
                    Chưa có đơn hàng.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
