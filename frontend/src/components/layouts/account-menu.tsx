'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import {
  History,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  ShoppingCart,
  UserRound,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { roleHomePath } from '@/lib/routes';
import type { UserRole } from '@/types/auth';

const roleLabel: Record<UserRole, string> = {
  ADMIN: 'Quản trị viên',
  STAFF: 'Nhân viên',
  CUSTOMER: 'Khách hàng',
};

const primaryRoute: Record<UserRole, { href: string; label: string; icon: typeof LayoutDashboard }> = {
  ADMIN: { href: roleHomePath.ADMIN, label: 'Vào trang quản trị', icon: LayoutDashboard },
  STAFF: { href: roleHomePath.STAFF, label: 'Khu nhân viên', icon: PackageCheck },
  CUSTOMER: { href: '/profile', label: 'Tài khoản', icon: UserRound },
};

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || 'U';
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

export function AccountMenu() {
  const { data: session, status } = useSession();

  if (status !== 'authenticated' || !session?.user) {
    return null;
  }

  const user = session.user;
  const role = user.role;
  const initials = getInitials(user.name, user.email);
  const primary = primaryRoute[role];
  const PrimaryIcon = primary.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-primary/20">
        <Avatar className="size-9 transition-shadow hover:shadow-md hover:shadow-primary/20">
          {user.image ? <AvatarImage alt={user.name ?? user.email ?? 'Tài khoản'} src={user.image} /> : null}
          <AvatarFallback className="bg-accent font-semibold text-accent-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-2" sideOffset={8}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2">
            <div className="min-w-0 space-y-1">
              <div className="truncate text-sm font-semibold text-foreground">
                {user.name ?? user.email ?? 'Tài khoản SmartOrder'}
              </div>
              {user.email ? <div className="truncate text-xs text-muted-foreground">{user.email}</div> : null}
              <div className="inline-flex rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                {roleLabel[role]}
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={primary.href} />}>
          <PrimaryIcon className="size-4" />
          {primary.label}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/orders" />}>
          <PackageCheck className="size-4" />
          Đơn hàng của tôi
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/history" />}>
          <History className="size-4" />
          Lịch sử mua hàng
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/cart" />}>
          <ShoppingCart className="size-4" />
          Giỏ hàng
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => void signOut({ callbackUrl: '/' })}
          variant="destructive"
        >
          <LogOut className="size-4" />
          Đăng xuất
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}