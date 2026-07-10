import Link from "next/link";
import {
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Package,
  ShoppingBag,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { getLabel, orderStatusLabel } from "@/constants/labels";
import { formatCurrency } from "@/features/revenue/summary-cards";
import type { DashboardOverview } from "./types";

export function DashboardKpiCards({ overview }: { overview: DashboardOverview }) {
  const cards = [
    {
      detail: "Đơn đã thanh toán hoặc hoàn tất trong hôm nay",
      icon: CircleDollarSign,
      title: "Doanh thu hôm nay",
      value: formatCurrency(overview.kpis.revenueToday),
    },
    {
      detail: "Đơn được tạo từ đầu ngày đến hiện tại",
      icon: ShoppingBag,
      title: "Đơn mới hôm nay",
      value: overview.kpis.newOrdersToday.toLocaleString("vi-VN"),
    },
    {
      detail: "Đơn chưa được xác nhận xử lý",
      icon: Clock3,
      title: "Đơn chờ xử lý",
      value: overview.kpis.pendingOrders.toLocaleString("vi-VN"),
    },
    {
      detail: "Đơn đang chuẩn bị, sẵn sàng hoặc giao hàng",
      icon: ClipboardList,
      title: "Đơn đang vận hành",
      value: overview.kpis.activeOrders.toLocaleString("vi-VN"),
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-4" />
              </span>
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="text-2xl font-semibold tracking-normal">
                {card.value}
              </div>
              <p className="text-xs text-muted-foreground">{card.detail}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function DashboardRecentOrders({
  orders,
}: {
  orders: DashboardOverview["recentOrders"];
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <CardTitle className="text-base">Đơn hàng gần đây</CardTitle>
        <Link
          className={buttonVariants({ size: "sm", variant: "outline" })}
          href="/admin/orders"
        >
          Xem tất cả
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {orders.map((order) => (
          <div
            className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm"
            key={order.id}
          >
            <div className="min-w-0">
              <Link
                className="font-medium hover:text-primary hover:underline"
                href={`/admin/orders/${order.id}`}
              >
                #{order.orderCode}
              </Link>
              <p className="truncate text-xs text-muted-foreground">
                {order.customerName ?? "Khách vãng lai"} ·{" "}
                {new Date(order.createdAt).toLocaleTimeString("vi-VN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div className="shrink-0 space-y-1 text-right">
              <StatusBadge tone="info">
                {getLabel(orderStatusLabel, order.status, order.status)}
              </StatusBadge>
              <div className="text-xs font-medium">
                {formatCurrency(order.totalAmount)}
              </div>
            </div>
          </div>
        ))}
        {!orders.length ? (
          <p className="py-4 text-center text-sm text-muted-foreground">
            Chưa có đơn hàng gần đây.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function DashboardShortcuts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thao tác nhanh</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2">
        <Link className={buttonVariants({ variant: "outline" })} href="/admin/orders">
          <ClipboardList className="size-4" />
          Quản lý đơn hàng
        </Link>
        <Link className={buttonVariants({ variant: "outline" })} href="/admin/products/new">
          <Package className="size-4" />
          Tạo sản phẩm
        </Link>
        <Link className={buttonVariants({ variant: "outline" })} href="/admin/customers">
          <ShoppingBag className="size-4" />
          Khách hàng
        </Link>
        <Link className={buttonVariants({ variant: "outline" })} href="/admin/revenue">
          <CircleDollarSign className="size-4" />
          Phân tích doanh thu
        </Link>
      </CardContent>
    </Card>
  );
}
