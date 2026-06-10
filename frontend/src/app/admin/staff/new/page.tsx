import { PageHeader } from '@/components/shared/page-header';
import { createStaffAction } from '@/features/staff/actions';
import { StaffForm } from '@/features/staff/staff-form';

export default function NewStaffPage() {
  return (
    <div className="space-y-6">
      <PageHeader description="Tạo tài khoản nhân viên để xử lý đơn hàng và chấm công." title="Nhân viên mới" />
      <StaffForm action={createStaffAction} />
    </div>
  );
}

