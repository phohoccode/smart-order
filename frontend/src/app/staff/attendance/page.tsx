import { Clock } from "lucide-react";

import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendanceActions } from "@/features/staff/attendance-actions";
import { getPaginatedMyAttendances } from "@/features/staff/api";

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString() : "-";
}

function parsePositiveInt(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : fallback;
}

export default async function StaffAttendancePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const page = parsePositiveInt(params.page, 1);
  const limit = parsePositiveInt(params.limit, 10);
  const attendances = await getPaginatedMyAttendances({ limit, page });
  const latest = attendances.items[0];
  const canCheckOut = latest?.status === "CHECKED_IN" && !latest.checkOutAt;

  return (
    <div className="space-y-6">
      <PageHeader
        description="Kiểm tra trạng thái chấm công và lịch sử làm việc."
        title="Chấm công"
      />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="size-4" />
            Hôm nay
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 text-sm">
            <div>
              Trạng thái:{" "}
              {latest ? (
                <StatusBadge
                  tone={latest.status === "CHECKED_OUT" ? "success" : "info"}
                >
                  {latest.status === "CHECKED_OUT" ? "Đã ra ca" : "Đang trong ca"}
                </StatusBadge>
              ) : (
                <StatusBadge>Chưa có bản ghi</StatusBadge>
              )}
            </div>
            <div className="text-muted-foreground">
              Vào ca: {formatDateTime(latest?.checkInAt ?? null)}
            </div>
            <div className="text-muted-foreground">
              Ra ca: {formatDateTime(latest?.checkOutAt ?? null)}
            </div>
          </div>
          <AttendanceActions
            canCheckOut={canCheckOut}
            disableCheckIn={Boolean(latest && latest.status === "CHECKED_IN")}
          />
        </CardContent>
      </Card>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[720px] text-sm">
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
            {attendances.items.map((attendance) => (
              <tr className="border-t" key={attendance.id}>
                <td className="px-4 py-3">
                  {new Date(attendance.workDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  {formatDateTime(attendance.checkInAt)}
                </td>
                <td className="px-4 py-3">
                  {formatDateTime(attendance.checkOutAt)}
                </td>
                <td className="px-4 py-3">
                  {attendance.workingMinutes ?? "-"}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    tone={attendance.status === "CHECKED_OUT" ? "success" : "info"}
                  >
                    {attendance.status === "CHECKED_OUT" ? "Đã ra ca" : "Đang trong ca"}
                  </StatusBadge>
                </td>
              </tr>
            ))}
            {!attendances.items.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={5}
                >
                  Chưa có bản ghi chấm công.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <CustomerPagination
        itemLabel="bản ghi"
        limit={attendances.meta.limit}
        limitOptions={[10, 20, 50]}
        page={attendances.meta.page}
        total={attendances.meta.total}
        totalPages={attendances.meta.totalPages}
      />
    </div>
  );
}
