import { getAuthSession } from "@/lib/auth";

export async function hasStaffPermission(permission: string) {
  const session = await getAuthSession();
  return Boolean(session?.user.permissions.includes(permission));
}
