import { UserPlus } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function NewStaffLoading() {
  return (
    <AdminFormLoading
      description="Tạo tài khoản nhân viên mới."
      fields={6}
      icon={UserPlus}
      sidebarCards={2}
      title="Nhân viên mới"
    />
  );
}
