'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ClipboardList, Clock, Store } from 'lucide-react';
import { cn } from '@/lib/utils';

const staffNavItems = [
  { label: 'Orders', href: '/staff/orders', icon: ClipboardList },
  { label: 'POS', href: '/staff/pos', icon: Store },
  { label: 'Attendance', href: '/staff/attendance', icon: Clock },
];

export function StaffSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-60 shrink-0 border-r bg-background lg:block">
      <div className="flex h-16 items-center border-b px-5">
        <Link className="text-lg font-semibold" href="/staff/orders">
          SmartOrder Staff
        </Link>
      </div>
      <nav className="space-y-1 p-3">
        {staffNavItems.map((item) => {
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