import { KeyRound } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function StaffPermissionsLoading() {
  return (
    <AdminFormLoading
      description="Thiết lập quyền truy cập cho nhân viên."
      fields={8}
      icon={KeyRound}
      sidebarCards={1}
      title="Quyền nhân viên"
    />
  );
}
