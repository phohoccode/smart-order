"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import {
  ClipboardList,
  Home,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserRole } from "@/types/auth";

type AdminUserMenuUser = {
  email?: string | null;
  name?: string | null;
  role: UserRole;
};

const roleLabel: Record<UserRole, string> = {
  ADMIN: "Quản trị viên",
  CUSTOMER: "Khách hàng",
  STAFF: "Nhân viên",
};

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || "AD";
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

export function AdminUserMenu({ user }: { user?: AdminUserMenuUser | null }) {
  const displayName = user?.name?.trim() || "Quản trị viên";
  const email = user?.email?.trim();
  const role = user?.role ?? "ADMIN";
  const initials = getInitials(displayName, email);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-primary/20">
        <Avatar className="size-10 cursor-pointer transition-all hover:shadow-md hover:shadow-primary/20">
          <AvatarFallback className="bg-orange-50 font-semibold text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-2" sideOffset={8}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2">
            <div className="min-w-0 space-y-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-foreground">
                  {displayName}
                </div>
                {email ? (
                  <div className="truncate text-xs text-muted-foreground">
                    {email}
                  </div>
                ) : null}
              </div>
              <Badge className="w-fit px-2 text-[11px]" variant="secondary">
                {roleLabel[role]}
              </Badge>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem render={<Link href="/" />}>
          <Home className="size-4" />
          Về trang chủ
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/admin/settings" />}>
          <Settings className="size-4" />
          Cài đặt hệ thống
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/admin/audit-logs" />}>
          <ClipboardList className="size-4" />
          Nhật ký thao tác
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => void signOut({ callbackUrl: "/login" })}
          variant="destructive"
        >
          <LogOut className="size-4" />
          Đăng xuất
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
