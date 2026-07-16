import type { UserRole } from "@/types/auth";

export const roleLabel: Record<UserRole, string> = {
  ADMIN: "Quản trị viên",
  STAFF: "Nhân viên",
  CUSTOMER: "Khách hàng",
};

export function getUserInitials(
  name?: string | null,
  email?: string | null,
  fallback = "U",
) {
  const source = name?.trim() || email?.trim() || fallback;
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}
