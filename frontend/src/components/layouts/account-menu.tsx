'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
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
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types/auth';
import {
  type CustomerNavItem,
  isCustomerNavItemActive,
} from './customer-navigation';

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

type AccountMenuProps = {
  cartItemCount?: number;
  favoriteCount?: number;
  mobileNavItems?: CustomerNavItem[];
  unreadNotificationCount?: number;
};

function getInitials(name?: string | null, email?: string | null) {
  const source = name?.trim() || email?.trim() || 'U';
  const parts = source.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return source.slice(0, 2).toUpperCase();
}

function getMenuBadgeCount(
  href: string,
  cartItemCount: number,
  favoriteCount: number,
  unreadNotificationCount: number,
) {
  if (href === '/cart') {
    return cartItemCount;
  }

  if (href === '/favorites') {
    return favoriteCount;
  }

  if (href === '/notifications') {
    return unreadNotificationCount;
  }

  return 0;
}

export function AccountMenu({
  cartItemCount = 0,
  favoriteCount = 0,
  mobileNavItems = [],
  unreadNotificationCount = 0,
}: AccountMenuProps = {}) {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status !== 'authenticated' || !session?.user) {
    return null;
  }

  const user = session.user;
  const role = user.role;
  const initials = getInitials(user.name, user.email);
  const primary = primaryRoute[role];
  const PrimaryIcon = primary.icon;
  const showMobileNavigation = role === 'CUSTOMER' && mobileNavItems.length > 0;
  const mobileNavigationItems = mobileNavItems.filter((item) => item.href !== primary.href);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-primary/20 md:size-9">
        <Avatar className="size-9 transition-shadow hover:shadow-md hover:shadow-primary/20 md:size-8">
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
                {user.name ?? user.email ?? 'Tài khoản'}
              </div>
              {user.email ? <div className="truncate text-xs text-muted-foreground">{user.email}</div> : null}
              <div className="inline-flex rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                {roleLabel[role]}
              </div>
            </div>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          aria-current={pathname === primary.href || pathname.startsWith(`${primary.href}/`) ? 'page' : undefined}
          className={cn(
            pathname === primary.href || pathname.startsWith(`${primary.href}/`)
              ? 'bg-accent text-primary [&_svg]:text-primary'
              : '',
          )}
          render={<Link href={primary.href} />}
        >
          <PrimaryIcon className="size-4" />
          {primary.label}
        </DropdownMenuItem>
        {showMobileNavigation ? (
          <>
            <DropdownMenuSeparator className="md:hidden" />
            <DropdownMenuGroup className="md:hidden">
              <DropdownMenuLabel className="px-2 py-1.5">
                Điều hướng
              </DropdownMenuLabel>
              {mobileNavigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = isCustomerNavItemActive(pathname, item);
                const badgeCount = getMenuBadgeCount(
                  item.href,
                  cartItemCount,
                  favoriteCount,
                  unreadNotificationCount,
                );

                return (
                  <DropdownMenuItem
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'min-h-11 gap-2 px-3 py-2',
                      isActive && 'bg-accent text-primary [&_svg]:text-primary',
                    )}
                    key={item.href}
                    render={<Link href={item.href} />}
                  >
                    <Icon className="size-5 md:size-4" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {badgeCount > 0 ? (
                      <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                        {badgeCount > 99 ? '99+' : badgeCount}
                      </span>
                    ) : null}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="hidden md:flex" render={<Link href="/orders" />}>
          <PackageCheck className="size-4" />
          Đơn hàng của tôi
        </DropdownMenuItem>
        <DropdownMenuItem className="hidden md:flex" render={<Link href="/cart" />}>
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
