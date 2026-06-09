import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { PageHeader } from '@/components/shared/page-header';
import { updateStaffPermissionsAction } from '@/features/staff/actions';
import { getPermissions, getStaffMember } from '@/features/staff/api';

export default async function StaffPermissionsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [staff, permissions] = await Promise.all([getStaffMember(id), getPermissions()]);
  const selectedPermissionIds = new Set(staff.userPermissions.map((item) => item.permission.id));

  return (
    <div className="space-y-6">
      <PageHeader description={`Grant custom permissions for ${staff.name}.`} title="Staff permissions" />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateStaffPermissionsAction.bind(null, id)} className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              {permissions.map((permission) => (
                <label className="flex items-start gap-3 rounded-lg border p-3 text-sm" key={permission.id}>
                  <Checkbox name="permissionIds" value={permission.id} defaultChecked={selectedPermissionIds.has(permission.id)} />
                  <span className="space-y-1">
                    <span className="block font-medium">{permission.code}</span>
                    <span className="block text-muted-foreground">{permission.description ?? permission.name}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="flex items-center justify-end gap-2">
              <Link className={buttonVariants({ variant: 'outline' })} href="/admin/staff">Cancel</Link>
              <Button type="submit">Save permissions</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}