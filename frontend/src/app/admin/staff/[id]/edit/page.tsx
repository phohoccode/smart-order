import { AdminPage, AdminPageHeader } from "@/components/admin/layout";
import { updateStaffAction } from "@/features/staff/actions";
import { getStaffMember } from "@/features/staff/api";
import { StaffForm } from "@/features/staff/staff-form";

export default async function EditStaffPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const staff = await getStaffMember(id);

  return (
    <AdminPage>
      <AdminPageHeader
        description="Cập nhật thông tin liên hệ và đăng nhập của nhân viên."
        title="Sửa nhân viên"
      />
      <StaffForm action={updateStaffAction.bind(null, id)} staff={staff} />
    </AdminPage>
  );
}
