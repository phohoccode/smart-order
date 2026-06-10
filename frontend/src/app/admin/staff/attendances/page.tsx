import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { getAttendances, getStaff } from '@/features/staff/api';

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString() : '-';
}

export default async function AdminAttendancesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const [staff, attendances] = await Promise.all([
    getStaff(),
    getAttendances(params.staffId),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader description="Review check-in and check-out records for staff." title="History chấm công" />
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select className="h-11 w-64 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={params.staffId ?? ''} name="staffId">
          <option value="">Tất cả nhân viên</option>
          {staff.map((member) => (
            <option key={member.id} value={member.id}>{member.name}</option>
          ))}
        </select>
        <button className="h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground" type="submit">Lọc</button>
      </form>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Nhân viên</th>
              <th className="px-4 py-3 font-medium">Ngày làm việc</th>
              <th className="px-4 py-3 font-medium">Vào ca</th>
              <th className="px-4 py-3 font-medium">Ra ca</th>
              <th className="px-4 py-3 font-medium">Số phút</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {attendances.map((attendance) => (
              <tr className="border-t" key={attendance.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{attendance.staff?.name ?? 'Unknown staff'}</div>
                  <div className="text-xs text-muted-foreground">{attendance.staff?.email ?? attendance.staff?.phone ?? ''}</div>
                </td>
                <td className="px-4 py-3">{new Date(attendance.workDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">{formatDateTime(attendance.checkInAt)}</td>
                <td className="px-4 py-3">{formatDateTime(attendance.checkOutAt)}</td>
                <td className="px-4 py-3">{attendance.workingMinutes ?? '-'}</td>
                <td className="px-4 py-3"><StatusBadge tone={attendance.status === 'CHECKED_OUT' ? 'success' : 'info'}>{attendance.status}</StatusBadge></td>
              </tr>
            ))}
            {!attendances.length ? (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={6}>Chưa có bản ghi chấm công.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
