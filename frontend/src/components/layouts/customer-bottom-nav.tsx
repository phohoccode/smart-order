"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { listenFavoriteUpdated } from "@/features/favorites/favorite-events";
import { useNotificationSocket } from "@/features/notifications/notification-socket-provider";
import {
  getCustomerNavItems,
  isCustomerNavItemActive,
} from "./customer-navigation";

const bottomNavsHide = ["/ai", "/favorites"];

export function CustomerBottomNav({
  aiEnabled = true,
  initialCartItemCount,
  initialFavoriteCount,
}: {
  aiEnabled?: boolean;
  initialCartItemCount: number;
  initialFavoriteCount: number;
}) {
  const pathname = usePathname();
  const { unread } = useNotificationSocket();
  const [cartItemCount, setCartItemCount] = useState(initialCartItemCount);
  const [favoriteCount, setFavoriteCount] = useState(initialFavoriteCount);
  const navItems = getCustomerNavItems(aiEnabled)
    .map((item) =>
      item.href === "/orders" ? { ...item, label: "Đơn hàng" } : item,
    )
    .filter((item) => !bottomNavsHide.includes(item.href));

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

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t bg-card/95 px-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 shadow-[0_-8px_24px_rgba(28,25,23,0.08)] backdrop-blur md:hidden">
      <div
        className="mx-auto grid max-w-lg gap-1"
        style={{
          gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))`,
        }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = isCustomerNavItemActive(pathname, item);
          const isCart = item.href === "/cart";
          const isFavorites = item.href === "/favorites";
          const isNotifications = item.href === "/notifications";

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                isActive &&
                  "bg-accent text-primary shadow-sm shadow-primary/10",
              )}
              href={item.href}
              key={item.href}
            >
              <span className="relative">
                <Icon
                  className={cn(
                    "size-5",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                />
                {isCart && cartItemCount > 0 ? (
                  <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                ) : null}
                {isFavorites && favoriteCount > 0 ? (
                  <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
                    {favoriteCount > 99 ? "99+" : favoriteCount}
                  </span>
                ) : null}
                {isNotifications && unread > 0 ? (
                  <span className="absolute -right-2.5 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
                    {unread > 99 ? "99+" : unread}
                  </span>
                ) : null}
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
