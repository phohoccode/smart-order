import { ClipboardList } from "lucide-react";
import { AdminLoading, AdminPage, AdminPageHeader } from "@/components/admin/layout";

export default function Loading() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Xem các thao tác quan trọng của admin và nhân viên được backend ghi lại."
        icon={ClipboardList}
        title="Nhật ký thao tác"
      />

      <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5 lg:flex-row">
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-64" />
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-64" />
        <div className="h-11 animate-pulse rounded-lg bg-muted lg:w-32" />
      </div>

      <AdminLoading rows={8} />
    </AdminPage>
  );
}
