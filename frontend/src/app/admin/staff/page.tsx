import Link from "next/link";
import { Edit, KeyRound, Plus, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  deleteStaffAction,
  updateStaffStatusAction,
} from "@/features/staff/actions";
import { getStaff } from "@/features/staff/api";
import type { UserStatus } from "@/features/staff/types";

const statuses: Array<UserStatus | "ALL"> = [
  "ALL",
  "ACTIVE",
  "INACTIVE",
  "LOCKED",
];

function statusTone(status: UserStatus) {
  if (status === "ACTIVE") return "success";
  if (status === "LOCKED") return "danger";
  return "neutral";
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
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/admin/staff/attendances"
            >
              History chấm công
            </Link>
            <Link className={buttonVariants()} href="/admin/staff/new">
              <Plus className="size-4" />
              Nhân viên mới
            </Link>
          </div>
        }
        description="Manage staff accounts, account status, and permissions. Xóad staff are soft-deleted."
        title="Nhân viên"
      />
      <form className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <select
          className="h-11 w-48 rounded-lg border border-input bg-card px-3 text-sm"
          defaultValue={params.status ?? ""}
          name="status"
        >
          {statuses.map((status) => (
            <option key={status} value={status === "ALL" ? "" : status}>
              {status}
            </option>
          ))}
        </select>
        <SubmitButton loadingText="Đang lọc..." type="submit">
          Lọc
        </SubmitButton>
      </form>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Nhân viên</th>
              <th className="px-4 py-3 font-medium">Liên hệ</th>
              <th className="px-4 py-3 font-medium">Permission</th>
              <th className="px-4 py-3 font-medium">Attendance gần nhất</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => {
              const latestAttendance = member.attendances[0];
              const nextStatus: UserStatus =
                member.status === "ACTIVE" ? "LOCKED" : "ACTIVE";

              return (
                <tr className="border-t" key={member.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{member.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Ngày tạo {new Date(member.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <div>{member.email ?? "No email"}</div>
                    <div>{member.phone ?? "No phone"}</div>
                  </td>
                  <td className="px-4 py-3">
                    {member.userPermission?.length
                      ? `${member.userPermission.length} permissions`
                      : "No custom permissions"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {latestAttendance
                      ? `${latestAttendance.status} - ${new Date(latestAttendance.checkInAt).toLocaleDateString()}`
                      : "No attendance"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={statusTone(member.status)}>
                      {member.status}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap justify-end gap-2">
                      <Link
                        className={buttonVariants({
                          size: "sm",
                          variant: "outline",
                        })}
                        href={`/admin/staff/${member.id}/edit`}
                      >
                        <Edit className="size-4" />
                        Sửa
                      </Link>
                      <Link
                        className={buttonVariants({
                          size: "sm",
                          variant: "outline",
                        })}
                        href={`/admin/staff/${member.id}/permissions`}
                      >
                        <KeyRound className="size-4" />
                        Permission
                      </Link>
                      <form
                        action={updateStaffStatusAction.bind(
                          null,
                          member.id,
                          nextStatus,
                        )}
                      >
                        <SubmitButton
                          loadingText="Đang cập nhật..."
                          size="sm"
                          type="submit"
                          variant="outline"
                        >
                          {member.status === "ACTIVE" ? "Khóa" : "Kích hoạt"}
                        </SubmitButton>
                      </form>
                      <form action={deleteStaffAction.bind(null, member.id)}>
                        <SubmitButton
                          loadingText="Đang xóa..."
                          size="sm"
                          type="submit"
                          variant="outline"
                        >
                          <Trash2 className="size-4" />
                          Xóa
                        </SubmitButton>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {!staff.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={6}
                >
                  Chưa có nhân viên.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
