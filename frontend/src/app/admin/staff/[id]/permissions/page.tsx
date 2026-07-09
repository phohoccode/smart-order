import Link from "next/link";
import { KeyRound, Save } from "lucide-react";
import {
  AdminActionBar,
  AdminCard,
  AdminPage,
  AdminPageHeader,
} from "@/components/admin/layout";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { updateStaffPermissionAction } from "@/features/staff/actions";
import { getPermission, getStaffMember } from "@/features/staff/api";
import { getLabel, permissionsLabel } from "@/constants/labels";

export default async function StaffPermissionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [staff, permissions] = await Promise.all([
    getStaffMember(id),
    getPermission(),
  ]);
  const selectedPermissionIds = new Set(
    staff.userPermissions?.map((item) => item.permission.id),
  );

  return (
    <AdminPage>
      <AdminPageHeader
        description={`Cấp quyền riêng cho ${staff.name}.`}
        title="Quyền hạn nhân viên"
      />
      <Alert>
        <AlertTitle>Lưu ý phiên đăng nhập</AlertTitle>
        <AlertDescription>
          Sau khi cập nhật quyền, nhân viên cần đăng xuất và đăng nhập lại để
          JWT/session nhận danh sách quyền mới.
        </AlertDescription>
      </Alert>
      <AdminCard icon={KeyRound} title="Quyền hạn">
        <ActionResultForm
          action={updateStaffPermissionAction.bind(null, id)}
          className="space-y-5"
          errorTitle="Không thể lưu quyền nhân viên"
          refreshOnSuccess={false}
        >
          <div className="grid gap-3 md:grid-cols-2">
            {permissions.map((permission) => (
              <label
                className="flex items-start gap-3 rounded-lg border p-3 text-sm"
                key={permission.id}
              >
                <Checkbox
                  defaultChecked={selectedPermissionIds.has(permission.id)}
                  name="permissionIds"
                  value={permission.id}
                />
                <span className="space-y-1">
                  <span className="block font-medium">{permission.code}</span>
                  <span className="block text-muted-foreground">
                    {getLabel(permissionsLabel, permission.code)}
                  </span>
                </span>
              </label>
            ))}
          </div>
          <AdminActionBar>
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/admin/staff"
            >
              Hủy
            </Link>
            <SubmitButton loadingText="Đang lưu..." type="submit">
              <Save className="size-4" />
              Lưu quyền
            </SubmitButton>
          </AdminActionBar>
        </ActionResultForm>
      </AdminCard>
    </AdminPage>
  );
}
