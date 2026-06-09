'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChartColumn,
  LayoutDashboard,
  MapPin,
  FolderTree,
  Package,
  Settings,
  ShoppingCart,
  TicketPercent,
  UserRound,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Categories', href: '/admin/categories', icon: FolderTree },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Staff', href: '/admin/staff', icon: Users },
  { label: 'Customers', href: '/admin/customers', icon: UserRound },
  { label: 'Revenue', href: '/admin/revenue', icon: ChartColumn },
  { label: 'Delivery zones', href: '/admin/delivery-zones', icon: MapPin },
  { label: 'Promotions', href: '/admin/promotions', icon: TicketPercent },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r bg-background lg:block">
      <div className="flex h-16 items-center border-b px-5">
        <Link className="text-lg font-semibold" href="/admin/dashboard">
          SmartOrder
        </Link>
      </div>
      <nav className="space-y-1 p-3">
        {adminNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              className={cn(
                'flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                isActive && 'bg-muted text-foreground',
              )}
              href={item.href}
              key={item.href}
            >
              <Icon className="size-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}