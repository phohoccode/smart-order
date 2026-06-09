'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, History, ShoppingBag, ShoppingCart, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SignOutButton } from './sign-out-button';

const customerNavItems = [
  { label: 'Products', href: '/products', icon: ShoppingBag },
  { label: 'Cart', href: '/cart', icon: ShoppingCart },
  { label: 'Orders', href: '/orders', icon: ShoppingBag },
  { label: 'History', href: '/history', icon: History },
  { label: 'Profile', href: '/profile', icon: UserRound },
  { label: 'AI', href: '/ai', icon: Bot },
];

export function CustomerHeader({ isSignedIn }: { isSignedIn: boolean }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link className="shrink-0 text-lg font-semibold" href="/products">
          SmartOrder
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {customerNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                className={cn(
                  'flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground',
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
        {isSignedIn ? <SignOutButton compact /> : <Link className="text-sm font-medium" href="/login">Sign in</Link>}
      </div>
    </header>
  );
}