"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { LogIn, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";
import { listenFavoriteUpdated } from "@/features/favorites/favorite-events";
import { useNotificationSocket } from "@/features/notifications/notification-socket-provider";
import {
  getCustomerNavItems,
  isCustomerNavItemActive,
} from "./customer-navigation";

export function CustomerHeader({
  aiEnabled = true,
  initialCartItemCount,
  initialFavoriteCount,
  isSignedIn,
  systemName = "SmartOrder",
}: {
  aiEnabled?: boolean;
  initialCartItemCount: number;
  initialFavoriteCount: number;
  isSignedIn: boolean;
  systemName?: string;
}) {
  const pathname = usePathname();
  const { status } = useSession();
  const { unread } = useNotificationSocket();
  const isAuthenticated =
    status === "authenticated" || (status === "loading" && isSignedIn);
  const [cartItemCount, setCartItemCount] = useState(initialCartItemCount);
  const [favoriteCount, setFavoriteCount] = useState(initialFavoriteCount);

  useEffect(() => {
    function handleCartUpdated(event: Event) {
      const detail = (
        event as CustomEvent<{ cartItemCount?: number; itemCount?: number }>
      ).detail;
      const nextCount = detail?.cartItemCount ?? detail?.itemCount;

      if (typeof nextCount === "number") {
        setCartItemCount(nextCount);
      }
    }

    window.addEventListener("smartorder:cart-updated", handleCartUpdated);
    return () =>
      window.removeEventListener("smartorder:cart-updated", handleCartUpdated);
  }, []);

  useEffect(
    () =>
      listenFavoriteUpdated((detail) => {
        const delta = detail.countDelta;
        if (typeof delta !== "number") return;

        setFavoriteCount((current) => Math.max(0, current + delta));
      }),
    [],
  );

  const navItems = getCustomerNavItems(aiEnabled);

  return (
    <header className="sticky top-0 z-20 border-b bg-card/90 shadow-sm shadow-stone-950/5 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <Link
          className="flex h-11 min-w-0 max-w-[calc(100vw-9rem)] items-center gap-2 truncate text-lg font-semibold text-foreground sm:max-w-none"
          href="/"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="size-4" />
          </span>
          <span className="truncate">{systemName}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isCustomerNavItemActive(pathname, item);
            const isCart = item.href === "/cart";
            const isFavorites = item.href === "/favorites";
            const isNotifications = item.href === "/notifications";

            return (
              <Link
                className={cn(
                  "flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive &&
                    "bg-accent text-accent-foreground shadow-sm shadow-primary/10 [&_svg]:text-primary",
                )}
                href={item.href}
                key={item.href}
              >
                <Icon className="size-4" />
                <span>{item.label}</span>
                {isCart && cartItemCount > 0 ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                    {cartItemCount}
                  </span>
                ) : null}
                {isFavorites && favoriteCount > 0 ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                    {favoriteCount}
                  </span>
                ) : null}
                {isNotifications && unread > 0 ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                    {unread}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        {isAuthenticated ? (
          <AccountMenu
            cartItemCount={cartItemCount}
            favoriteCount={favoriteCount}
            mobileNavItems={navItems}
            unreadNotificationCount={unread}
          />
        ) : (
          <Link
            className="flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground md:h-9"
            href="/login"
          >
            <LogIn className="size-4" />
            Đăng nhập
          </Link>
        )}
      </div>
    </header>
  );
}
