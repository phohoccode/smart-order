import { PageHeader } from '@/components/shared/page-header';
import { createStaffAction } from '@/features/staff/actions';
import { StaffForm } from '@/features/staff/staff-form';

export default function NewStaffPage() {
  return (
    <div className="space-y-6">
      <PageHeader description="Create a staff account for order handling and attendance." title="New staff" />
      <StaffForm action={createStaffAction} />
    </div>
  );
}
