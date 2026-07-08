import Link from "next/link";
import {
  CalendarClock,
  Edit,
  KeyRound,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { AdminStatusFilterForm } from "@/components/admin/admin-filter-forms";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import {
  attendanceStatusLabel,
  getLabel,
  userStatusLabel,
} from "@/constants/labels";
import { PageHeader } from "@/components/shared/page-header";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  deleteStaffAction,
  updateStaffStatusAction,
} from "@/features/staff/actions";
import { getStaff } from "@/features/staff/api";
import { StaffPermissionToast } from "@/features/staff/staff-permission-toast";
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
      {params.permissionsUpdated === "1" ? <StaffPermissionToast /> : null}
      <PageHeader
        icon={Users}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/admin/staff/attendances"
            >
              <CalendarClock />
              Lịch sử chấm công
            </Link>
            <Link className={buttonVariants()} href="/admin/staff/new">
              <Plus className="size-4" />
              Nhân viên mới
            </Link>
          </div>
        }
        description="Quản lý tài khoản nhân viên, trạng thái tài khoản và quyền hạn."
        title="Nhân viên"
      />
      <AdminStatusFilterForm
        initialStatus={params.status ?? ""}
        statusLabels={userStatusLabel}
        statuses={statuses}
      />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Nhân viên</th>
              <th className="px-4 py-3 font-medium">Liên hệ</th>
              <th className="px-4 py-3 font-medium">Quyền hạn</th>
              <th className="px-4 py-3 font-medium">Điểm danh gần nhất</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 text-right font-medium">Hành động</th>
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
                    <div>{member.email ?? "Không có email"}</div>
                    <div>{member.phone ?? "Không có số điện thoại"}</div>
                  </td>
                  <td className="px-4 py-3">
                    {member.userPermissions?.length
                      ? `${member.userPermissions.length} quyền`
                      : "Không có quyền hạn"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {latestAttendance
                      ? `${getLabel(attendanceStatusLabel, latestAttendance.status)} - ${new Date(latestAttendance.checkInAt).toLocaleDateString()}`
                      : "Không có điểm danh"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge tone={statusTone(member.status)}>
                      {getLabel(userStatusLabel, member.status)}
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
                        Quyền hạn
                      </Link>
                      <ActionResultForm
                        action={updateStaffStatusAction.bind(
                          null,
                          member.id,
                          nextStatus,
                        )}
                        errorTitle="Không thể cập nhật nhân viên"
                      >
                        <SubmitButton
                          loadingText="Đang cập nhật..."
                          size="sm"
                          type="submit"
                          variant="outline"
                        >
                          {member.status === "ACTIVE" ? "Khóa" : "Kích hoạt"}
                        </SubmitButton>
                      </ActionResultForm>
                      <ConfirmDeleteDialog
                        action={deleteStaffAction.bind(null, member.id)}
                        description="Bạn có chắc chắn muốn xoá nhân viên này không? Dữ liệu sẽ được ẩn khỏi hệ thống nhưng vẫn được lưu trong lịch sử."
                        loadingText="Đang xoá..."
                        trigger={
                          <Button size="sm" type="button" variant="outline">
                            <Trash2 className="size-4" />
                            Xoá
                          </Button>
                        }
                      />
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
