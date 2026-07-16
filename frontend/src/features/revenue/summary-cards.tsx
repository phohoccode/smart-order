import {
  CircleDollarSign,
  CheckCircle,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RevenueSummary } from "./types";

const currency = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number) {
  return currency.format(value);
}

export function RevenueSummaryCards({ summary }: { summary: RevenueSummary }) {
  const cards = [
    {
      title: "Tổng doanh thu",
      value: formatCurrency(summary.totalRevenue),
      detail: `Giá trị trung bình đơn đã thanh toán ${formatCurrency(summary.averageOrderValue)}`,
      icon: CircleDollarSign,
    },
    {
      title: "Tổng đơn hàng",
      value: summary.totalOrders?.toLocaleString("vi-VN"),
      detail: `${summary.paidOrders?.toLocaleString("vi-VN")} đơn đã thanh toán`,
      icon: CheckCircle,
    },
    {
      title: "Đơn hoàn tất",
      value: summary.completedOrders?.toLocaleString("vi-VN"),
      detail: "Đơn đã được vận hành hoàn tất",
      icon: ShoppingBag,
    },
    {
      title: "Đơn đã hủy",
      value: summary.cancelledOrders?.toLocaleString("vi-VN"),
      detail: "Đơn bị hủy trong khoảng đã chọn",
      icon: XCircle,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card
            className="transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-stone-950/10"
            key={card.title}
          >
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
