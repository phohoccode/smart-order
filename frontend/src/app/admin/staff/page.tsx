import Link from 'next/link';
import { Edit, KeyRound, Plus, Trash2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import {
  deleteStaffAction,
  updateStaffStatusAction,
} from '@/features/staff/actions';
import { getStaff } from '@/features/staff/api';
import type { UserStatus } from '@/features/staff/types';

const statuses: Array<UserStatus | 'ALL'> = ['ALL', 'ACTIVE', 'INACTIVE', 'LOCKED'];

function statusTone(status: UserStatus) {
  if (status === 'ACTIVE') return 'success';
  if (status === 'LOCKED') return 'danger';
  return 'neutral';
}

export default async function StaffPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const staff = await getStaff(params.status);

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <div className="flex flex-wrap gap-2">
            <Link className={buttonVariants({ variant: 'outline' })} href="/admin/staff/attendances">Attendance history</Link>
            <Link className={buttonVariants()} href="/admin/staff/new"><Plus className="size-4" />New staff</Link>
          </div>
        }
        description="Manage staff accounts, account status, and permissions. Deleted staff are soft-deleted."
        title="Staff"
      />
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select className="h-10 w-48 rounded-md border bg-background px-3 text-sm" defaultValue={params.status ?? ''} name="status">
          {statuses.map((status) => (
            <option key={status} value={status === 'ALL' ? '' : status}>{status}</option>
          ))}
        </select>
        <Button type="submit">Filter</Button>
      </form>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Staff</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">Permissions</th>
              <th className="px-4 py-3 font-medium">Latest attendance</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => {
              const latestAttendance = member.attendances[0];
              const nextStatus: UserStatus = member.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE';

              return (
                <tr className="border-t" key={member.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{member.name}</div>
                    <div className="text-xs text-muted-foreground">Created {new Date(member.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <div>{member.email ?? 'No email'}</div>
                    <div>{member.phone ?? 'No phone'}</div>
                  </td>
                  <td className="px-4 py-3">
                    {member.userPermissions.length ? `${member.userPermissions.length} permissions` : 'No custom permissions'}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {latestAttendance ? `${latestAttendance.status} - ${new Date(latestAttendance.checkInAt).toLocaleDateString()}` : 'No attendance'}
                  </td>
                  <td className="px-4 py-3"><StatusBadge tone={statusTone(member.status)}>{member.status}</StatusBadge></td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/admin/staff/${member.id}/edit`}><Edit className="size-4" />Edit</Link>
                      <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/admin/staff/${member.id}/permissions`}><KeyRound className="size-4" />Permissions</Link>
                      <form action={updateStaffStatusAction.bind(null, member.id, nextStatus)}>
                        <Button size="sm" type="submit" variant="outline">{member.status === 'ACTIVE' ? 'Lock' : 'Activate'}</Button>
                      </form>
                      <form action={deleteStaffAction.bind(null, member.id)}>
                        <Button size="sm" type="submit" variant="outline"><Trash2 className="size-4" />Delete</Button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {!staff.length ? (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={6}>No staff found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
