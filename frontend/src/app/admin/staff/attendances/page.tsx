import { AdminAttendanceFilterForm } from "@/components/admin/admin-filter-forms";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { attendanceStatusLabel, getLabel } from "@/constants/labels";
import { getAttendances, getStaff } from "@/features/staff/api";

function formatDateTime(value: string | null) {
  return value ? new Date(value).toLocaleString("vi-VN") : "-";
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
      <PageHeader
        description="Theo dõi lịch sử vào ca và ra ca của nhân viên."
        title="Lịch sử chấm công"
      />
      <AdminAttendanceFilterForm
        initialStaffId={params.staffId ?? ""}
        staff={staff}
      />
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
                  <div className="font-medium">
                    {attendance.staff?.name ?? "Không rõ nhân viên"}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {attendance.staff?.email ?? attendance.staff?.phone ?? ""}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {new Date(attendance.workDate).toLocaleDateString("vi-VN")}
                </td>
                <td className="px-4 py-3">
                  {formatDateTime(attendance.checkInAt)}
                </td>
                <td className="px-4 py-3">
                  {formatDateTime(attendance.checkOutAt)}
                </td>
                <td className="px-4 py-3">{attendance.workingMinutes ?? "-"}</td>
                <td className="px-4 py-3">
                  <StatusBadge
                    tone={attendance.status === "CHECKED_OUT" ? "success" : "info"}
                  >
                    {getLabel(attendanceStatusLabel, attendance.status)}
                  </StatusBadge>
                </td>
              </tr>
            ))}
            {!attendances.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={6}
                >
                  Chưa có bản ghi chấm công.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
