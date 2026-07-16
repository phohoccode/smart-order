import { Settings } from "lucide-react";
import {
  AdminCard,
  AdminLoading,
  AdminPage,
  AdminPageHeader,
} from "@/components/admin/layout";

export default function Loading() {
  return (
    <AdminPage className="mx-auto max-w-6xl">
      <AdminPageHeader
        description="Quản lý thông tin cửa hàng, đơn hàng, giao hàng, thanh toán và cấu hình hệ thống."
        icon={Settings}
        title="Cài đặt"
      />
      <div className="rounded-lg border bg-card p-1.5 shadow-sm shadow-stone-950/5">
        <div className="grid gap-1 md:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              className="h-10 animate-pulse rounded-lg bg-muted"
              key={index}
            />
          ))}
        </div>
      </div>
      <AdminCard>
        <AdminLoading rows={5} />
      </AdminCard>
    </AdminPage>
  );
}
