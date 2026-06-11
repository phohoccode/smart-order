import { Settings } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        description="Quản lý thông tin cửa hàng, đơn hàng, giao hàng, thanh toán và cấu hình hệ thống."
        icon={Settings}
        title="Cài đặt"
      />
      <div className="rounded-xl border bg-card p-1.5 shadow-sm shadow-stone-950/5">
        <div className="grid gap-1 md:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              className="h-10 animate-pulse rounded-lg bg-muted"
              key={index}
            />
          ))}
        </div>
      </div>
      <Card>
        <CardHeader>
          <div className="h-5 w-48 animate-pulse rounded bg-muted" />
          <div className="h-4 w-80 max-w-full animate-pulse rounded bg-muted" />
        </CardHeader>
        <CardContent className="grid gap-5 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div className="space-y-2" key={index}>
              <div className="h-4 w-36 animate-pulse rounded bg-muted" />
              <div className="h-11 animate-pulse rounded-lg bg-muted" />
            </div>
          ))}
          <div className="space-y-2 lg:col-span-2">
            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            <div className="h-28 animate-pulse rounded-lg bg-muted" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
