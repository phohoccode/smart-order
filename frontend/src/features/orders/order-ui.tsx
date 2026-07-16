import Link from "next/link";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  getLabel,
  orderItemStatusLabel,
  orderStatusLabel,
  paymentMethodLabel,
  paymentStatusLabel,
} from "@/constants/labels";
import { cancelOrderAction, cancelOrderItemAction } from "./actions";
import { OrderStatusUpdateForm } from "./order-status-update-form";
import type { Order, OrderStatus } from "./types";
import { CreditCard, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { createReviewAction } from "@/features/reviews/actions";
import { ReviewForm } from "@/features/reviews/review-form";

export function orderTone(status: OrderStatus) {
  if (status === "COMPLETED") return "success";
  if (status === "CANCELLED") return "danger";
  if (status === "PENDING") return "warning";
  return "info";
}

export function OrderTable({
  emptyText = "Chưa có đơn hàng.",
  orders,
  basePath,
  showCustomer = false,
}: {
  emptyText?: string;
  orders: Order[];
  basePath: string;
  showCustomer?: boolean;
}) {
  return (
    <div className="overflow-x-auto overflow-y-hidden w-full max-w-full min-w-0 rounded-lg border">
      <table className="w-full min-w-225 text-sm">
        <thead className="bg-muted/60 text-left">
          <tr>
            <th className="px-4 py-3 font-medium">Mã đơn</th>
            {showCustomer ? (
              <th className="px-4 py-3 font-medium">Khách hàng</th>
            ) : null}
            <th className="px-4 py-3 font-medium">Trạng thái</th>
            <th className="px-4 py-3 font-medium">Thanh toán</th>
            <th className="px-4 py-3 font-medium">Tổng tiền</th>
            <th className="px-4 py-3 font-medium">Ngày tạo</th>
            <th className="px-4 py-3 text-right font-medium">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr className="border-t" key={order.id}>
              <td className="px-4 py-3 font-medium">{order.orderCode}</td>
              {showCustomer ? (
                <td className="px-4 py-3">
                  {order.customer?.name ?? order.customerName ?? "-"}
                </td>
              ) : null}
              <td className="px-4 py-3">
                <StatusBadge tone={orderTone(order.status)}>
                  {getLabel(orderStatusLabel, order.status)}
                </StatusBadge>
              </td>
              <td className="px-4 py-3">
                {getLabel(paymentStatusLabel, order.paymentStatus)}
              </td>
              <td className="px-4 py-3">
                {Number(order.totalAmount).toLocaleString()} VND
              </td>
              <td className="px-4 py-3">
                {new Date(order.createdAt).toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                  href={`${basePath}/${order.id}`}
                >
                  <Eye className="mr-1" size={16} />
                  Xem
                </Link>
              </td>
            </tr>
          ))}
          {!orders.length ? (
            <tr>
              <td
                className="px-4 py-10 text-center text-muted-foreground"
                colSpan={showCustomer ? 7 : 6}
              >
                {emptyText}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

export function OrderDetail({
  customerCancelEnabled = true,
  onOptimisticStatusChange,
  order,
  staffMode = false,
}: {
  customerCancelEnabled?: boolean;
  onOptimisticStatusChange?: (status: OrderStatus) => void;
  order: Order;
  staffMode?: boolean;
}) {
  const canCancel =
    ["PENDING", "CONFIRMED"].includes(order.status) &&
    (staffMode || customerCancelEnabled);
  const paymentHref = staffMode
    ? `${order.id}/payment`
    : `/orders/${order.id}/payment`;
  const canReviewItems = !staffMode && order.status === "COMPLETED";
  const timelineStatuses: OrderStatus[] = [
    "PENDING",
    "CONFIRMED",
    "PREPARING",
    "DELIVERING",
    "COMPLETED",
  ];
  const currentTimelineIndex = timelineStatuses.indexOf(order.status);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Trạng thái</div>
          <div className="mt-2">
            <StatusBadge tone={orderTone(order.status)}>
              {getLabel(orderStatusLabel, order.status)}
            </StatusBadge>
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Thanh toán</div>
          <div className="mt-2 font-medium">
            {order.paymentMethod
              ? getLabel(paymentMethodLabel, order.paymentMethod)
              : "-"}{" "}
            / {getLabel(paymentStatusLabel, order.paymentStatus)}
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Tổng tiền</div>
          <div className="mt-2 font-semibold">
            {Number(order.totalAmount).toLocaleString()} VND
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">
            Thao tác thanh toán
          </div>
          <Link
            className={buttonVariants({
              className: "mt-2 w-full",
              size: "sm",
              variant: "default",
            })}
            href={paymentHref}
          >
            <CreditCard />
            Mở thanh toán
          </Link>
        </div>
      </section>
      {staffMode ? (
        <OrderStatusUpdateForm
          currentStatus={order.status}
          key={`${order.id}:${order.status}`}
          onOptimisticStatusChange={onOptimisticStatusChange}
          orderId={order.id}
        />
      ) : null}
      <section className="rounded-lg border p-4 text-sm">
        <h2 className="font-semibold">Giao hàng</h2>
        <div className="mt-3 space-y-1 text-muted-foreground">
          <div>
            {order.receiverName ?? order.customerName} -{" "}
            {order.receiverPhone ?? order.customerPhone}
          </div>
          <div>{order.deliveryAddressText}</div>
          <div>{order.deliveryZoneName}</div>
          {order.note ? <div>Ghi chú: {order.note}</div> : null}
        </div>
      </section>
      <section className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3">Sản phẩm</th>
              <th className="px-4 py-3">Số lượng</th>
              <th className="px-4 py-3">Giá</th>
              <th className="px-4 py-3">Trạng thái</th>
              {canReviewItems ? <th className="px-4 py-3">Đánh giá</th> : null}
              {staffMode ? <th className="px-4 py-3">Hành động</th> : null}
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr className="border-t" key={item.id}>
                <td className="px-4 py-3 font-medium">{item.productName}</td>
                <td className="px-4 py-3">{item.quantity}</td>
                <td className="px-4 py-3">
                  {Number(item.price).toLocaleString()} VND
                </td>
                <td className="px-4 py-3">
                  {getLabel(orderItemStatusLabel, item.status)}
                  {item.cancelReason ? ` - ${item.cancelReason}` : ""}
                </td>
                {canReviewItems ? (
                  <td className="px-4 py-3 align-top">
                    {item.status === "ACTIVE" ? (
                      <ReviewForm
                        action={createReviewAction.bind(
                          null,
                          order.id,
                          item.id,
                        )}
                        initialReview={order.reviews?.find(
                          (review) => review.productId === item.productId,
                        )}
                      />
                    ) : null}
                  </td>
                ) : null}
                {staffMode ? (
                  <td className="px-4 py-3">
                    {item.status === "ACTIVE" ? (
                      <ConfirmDeleteDialog
                        action={cancelOrderItemAction.bind(
                          null,
                          order.id,
                          item.id,
                        )}
                        confirmText="Huỷ món"
                        description="Sản phẩm sẽ bị huỷ khỏi đơn hàng nhưng lịch sử thao tác vẫn được lưu lại."
                        formFields={
                          <Input
                            name="reason"
                            placeholder="Lý do huỷ"
                            required
                          />
                        }
                        loadingText="Đang huỷ..."
                        successText="Huỷ món thành công"
                        title="Huỷ sản phẩm trong đơn?"
                        trigger={
                          <Button
                            disabled={order.status === "CANCELLED"}
                            size="sm"
                            type="button"
                            variant="outline"
                          >
                            Huỷ món
                          </Button>
                        }
                      />
                    ) : null}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="space-y-3">
        <h2 className="text-base font-semibold">Tiến trình đơn hàng</h2>
        <div className="grid gap-3 sm:grid-cols-5">
          {timelineStatuses.map((status, index) => {
            const isDone =
              order.status === "COMPLETED" ||
              (currentTimelineIndex >= 0 && index <= currentTimelineIndex);
            const isCancelled = order.status === "CANCELLED";

            return (
              <div
                className={cn(
                  "rounded-lg border p-3 text-sm",
                  isDone && "border-primary/30 bg-accent",
                  isCancelled &&
                    index === 0 &&
                    "border-destructive/30 bg-destructive/10",
                )}
                key={status}
              >
                <div className="font-medium">
                  {getLabel(orderStatusLabel, status)}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {isCancelled && index === 0
                    ? "Đã hủy"
                    : isDone
                      ? "Đã cập nhật"
                      : "Đang chờ"}
                </div>
              </div>
            );
          })}
        </div>
        <div className="space-y-2">
          {order.histories.map((history) => (
            <div className="rounded-lg border p-3 text-sm" key={history.id}>
              <div className="font-medium">
                {history.action === "ORDER_CREATED"
                  ? "Đã tạo đơn"
                  : history.action === "STATUS_UPDATED"
                    ? "Cập nhật trạng thái"
                    : history.action === "ORDER_CANCELLED"
                      ? "Đã hủy đơn"
                      : history.action === "ORDER_ITEM_CANCELLED"
                        ? "Đã hủy sản phẩm"
                        : history.action}
              </div>
              <div className="text-muted-foreground">
                {new Date(history.createdAt).toLocaleString()}{" "}
                {history.newStatus
                  ? `- ${getLabel(orderStatusLabel, history.newStatus)}`
                  : ""}
              </div>
              {history.note ? (
                <div className="text-muted-foreground">
                  Ghi chú: {history.note}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>
      {canCancel ? (
        <div className="flex items-center justify-end">
          <ConfirmDeleteDialog
            action={cancelOrderAction.bind(null, order.id)}
            confirmText="Huỷ đơn"
            description="Bạn có chắc chắn muốn huỷ đơn hàng này không? Lịch sử thao tác vẫn được lưu lại."
            formFields={<Input name="reason" placeholder="Lý do huỷ" />}
            loadingText="Đang huỷ..."
            successText="Huỷ đơn thành công"
            title="Huỷ đơn hàng?"
            trigger={
              <Button
                type="button"
                variant="destructive"
                className={cn("lg:min-w-30 lg:w-auto w-full")}
              >
                Huỷ đơn
              </Button>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
