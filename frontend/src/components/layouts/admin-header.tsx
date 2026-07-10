import type { UserRole } from "@/types/auth";
import { Badge } from "@/components/ui/badge";
import { AdminMobileSidebar } from "./admin-sidebar";
import { AdminUserMenu } from "./admin-user-menu";

type HeaderUser = {
  email?: string | null;
  name?: string | null;
  role: UserRole;
};

export function AdminHeader({
  description = "Quản lý hệ thống",
  systemName,
  title = "Không gian quản trị",
  user,
}: {
  description?: string;
  systemName?: string;
  title?: string;
  user?: HeaderUser | null;
}) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b bg-card/90 px-4 shadow-sm shadow-stone-950/5 backdrop-blur sm:h-16 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <AdminMobileSidebar systemName={systemName} />
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{title}</div>
          <div className="hidden text-xs text-muted-foreground sm:block">
            {description}
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {user ? (
          <Badge
            className="hidden px-2 text-[11px] sm:inline-flex sm:text-xs"
            variant="secondary"
          >
            {user.role === "ADMIN" ? "Quản trị viên" : user.role}
          </Badge>
        ) : null}
        <AdminUserMenu user={user} />
      </div>
    </header>
  );
}
