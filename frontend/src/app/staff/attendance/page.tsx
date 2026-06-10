import { Clock } from 'lucide-react';
import { SubmitButton } from '@/components/shared/loading-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { checkInAction, checkOutAction } from '@/features/staff/actions';
import { getMyAttendances } from '@/features/staff/api';

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString() : '-';
}

export default async function StaffAttendancePage() {
  const attendances = await getMyAttendances();
  const latest = attendances[0];
  const canCheckOut = latest?.status === 'CHECKED_IN' && !latest.checkOutAt;

  return (
    <div className="space-y-6">
      <PageHeader description="Kiểm tra trạng thái chấm công và lịch sử làm việc." title="Attendance" />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><Clock className="size-4" />Hôm nay</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-sm">
            <div>Status: {latest ? <StatusBadge tone={latest.status === 'CHECKED_OUT' ? 'success' : 'info'}>{latest.status}</StatusBadge> : <StatusBadge>Chưa có bản ghi</StatusBadge>}</div>
            <div className="text-muted-foreground">Vào ca: {formatDateTime(latest?.checkInAt ?? null)}</div>
            <div className="text-muted-foreground">Ra ca: {formatDateTime(latest?.checkOutAt ?? null)}</div>
          </div>
          <div className="flex gap-2">
            <form action={checkInAction}>
              <SubmitButton disabled={Boolean(latest && latest.status === 'CHECKED_IN')} loadingText="Đang vào ca..." type="submit" variant="outline">Vào ca</SubmitButton>
            </form>
            <form action={checkOutAction}>
              <SubmitButton disabled={!canCheckOut} loadingText="Đang ra ca..." type="submit">Ra ca</SubmitButton>
            </form>
          </div>
        </CardContent>
      </Card>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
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
                <td className="px-4 py-3">{new Date(attendance.workDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">{formatDateTime(attendance.checkInAt)}</td>
                <td className="px-4 py-3">{formatDateTime(attendance.checkOutAt)}</td>
                <td className="px-4 py-3">{attendance.workingMinutes ?? '-'}</td>
                <td className="px-4 py-3"><StatusBadge tone={attendance.status === 'CHECKED_OUT' ? 'success' : 'info'}>{attendance.status}</StatusBadge></td>
              </tr>
            ))}
            {!attendances.length ? (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>Chưa có bản ghi chấm công.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

