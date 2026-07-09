import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { createStaffAction } from "@/features/staff/actions";
import { StaffForm } from "@/features/staff/staff-form";

export default function NewStaffPage() {
  return (
    <AdminPage>
      <AdminPageHeader
        description="Tạo tài khoản nhân viên để xử lý đơn hàng và chấm công."
        title="Nhân viên mới"
      />
      <StaffForm action={createStaffAction} />
    </AdminPage>
  );
}
