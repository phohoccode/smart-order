import { PageHeader } from '@/components/shared/page-header';
import { updateStaffAction } from '@/features/staff/actions';
import { getStaffMember } from '@/features/staff/api';
import { StaffForm } from '@/features/staff/staff-form';

export default async function EditStaffPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const staff = await getStaffMember(id);

  return (
    <div className="space-y-6">
      <PageHeader description="Update staff contact and login details." title="Edit staff" />
      <StaffForm staff={staff} action={updateStaffAction.bind(null, id)} />
    </div>
  );
}