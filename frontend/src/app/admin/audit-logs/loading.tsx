import { ClipboardList } from "lucide-react";
import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import {
  LoadingRegion,
  TableSkeleton,
  ToolbarSkeleton,
} from "@/components/shared/loading-skeletons";

export default function Loading() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Xem các thao tác quan trọng của admin và nhân viên được backend ghi lại."
        icon={ClipboardList}
        title="Nhật ký thao tác"
      />

      <LoadingRegion className="space-y-6">
        <ToolbarSkeleton controls={3} />
        <TableSkeleton columns={6} minWidth={1320} rows={6} tallRows />
      </LoadingRegion>
    </AdminPage>
  );
}
