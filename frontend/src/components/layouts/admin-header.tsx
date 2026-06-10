import type { UserRole } from "@/types/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AdminMobileSidebar } from "./admin-sidebar";
import { SignOutButton } from "./sign-out-button";

type HeaderUser = {
  name?: string | null;
  role: UserRole;
};

export function AdminHeader({
  user,
  title = "Không gian quản trị",
  description = "Quản lý hệ thống",
}: {
  user?: HeaderUser | null;
  title?: string;
  description?: string;
}) {
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b bg-card/90 px-4 shadow-sm shadow-stone-950/5 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <AdminMobileSidebar />
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">{title}</div>
          <div className="hidden text-xs text-muted-foreground sm:block">
            {description}
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {user ? (
          <Badge className="px-2 text-[11px] sm:text-xs" variant="secondary">
            {user.role}
          </Badge>
        ) : null}
        <Avatar className="size-9">
          <AvatarFallback>{initials || "U"}</AvatarFallback>
        </Avatar>
        <SignOutButton compact />
      </div>
    </header>
  );
}
