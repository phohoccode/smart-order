import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
      <PageHeader description="Check your attendance status and work history." title="Attendance" />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base"><Clock className="size-4" />Today</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-sm">
            <div>Status: {latest ? <StatusBadge tone={latest.status === 'CHECKED_OUT' ? 'success' : 'info'}>{latest.status}</StatusBadge> : <StatusBadge>No record</StatusBadge>}</div>
            <div className="text-muted-foreground">Check-in: {formatDateTime(latest?.checkInAt ?? null)}</div>
            <div className="text-muted-foreground">Check-out: {formatDateTime(latest?.checkOutAt ?? null)}</div>
          </div>
          <div className="flex gap-2">
            <form action={checkInAction}>
              <Button disabled={Boolean(latest && latest.status === 'CHECKED_IN')} type="submit" variant="outline">Check in</Button>
            </form>
            <form action={checkOutAction}>
              <Button disabled={!canCheckOut} type="submit">Check out</Button>
            </form>
          </div>
        </CardContent>
      </Card>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Work date</th>
              <th className="px-4 py-3 font-medium">Check-in</th>
              <th className="px-4 py-3 font-medium">Check-out</th>
              <th className="px-4 py-3 font-medium">Minutes</th>
              <th className="px-4 py-3 font-medium">Status</th>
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
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>No attendance records found.</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}