import { Users } from "lucide-react";
import { AdminListLoading } from "@/components/admin/layout";

export default function StaffListLoading() {
  return (
    <AdminListLoading
      columns={7}
      controls={2}
      description="Quản lý tài khoản và trạng thái nhân viên."
      icon={Users}
      minWidth={960}
      title="Nhân viên"
    />
  );
}
