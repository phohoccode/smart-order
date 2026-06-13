import { UserCog } from "lucide-react";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getLabel, userStatusLabel } from "@/constants/labels";
import { getStaff } from "@/features/staff/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

export default async function StaffTeamPage() {
  if (!(await hasStaffPermission("staff:manage"))) {
    return <ForbiddenState />;
  }

  const staff = await getStaff();

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh danh sách nhân viên và số quyền được cấp."
        icon={UserCog}
        title="Nhân viên"
      />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Nhân viên</th>
                  <th className="px-4 py-3 font-medium">Liên hệ</th>
                  <th className="px-4 py-3 font-medium">Quyền riêng</th>
                  <th className="px-4 py-3 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {staff.slice(0, 10).map((member) => (
                  <tr className="border-t" key={member.id}>
                    <td className="px-4 py-3 font-medium">{member.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div>{member.email ?? "Không có email"}</div>
                      <div>{member.phone ?? "Không có số điện thoại"}</div>
                    </td>
                    <td className="px-4 py-3">
                      {member.userPermissions?.length
                        ? `${member.userPermissions.length} quyền`
                        : "Không có quyền riêng"}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge>
                        {getLabel(userStatusLabel, member.status)}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
                {!staff.length ? (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={4}>
                      Chưa có nhân viên.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
