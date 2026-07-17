import { UserPen } from "lucide-react";
import { AdminFormLoading } from "@/components/admin/layout";

export default function EditStaffLoading() {
  return (
    <AdminFormLoading
      description="Cập nhật thông tin và trạng thái nhân viên."
      fields={6}
      icon={UserPen}
      sidebarCards={2}
      title="Sửa nhân viên"
    />
  );
}
