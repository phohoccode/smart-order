"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  Bot,
  ClipboardList,
  Heart,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const bottomNavItems = [
  {
    label: "Sản phẩm",
    href: "/products",
    icon: ShoppingBag,
    activePrefixes: ["/products"],
  },
  {
    label: "Yêu thích",
    href: "/favorites",
    icon: Heart,
    activePrefixes: ["/favorites"],
  },
  {
    label: "Giỏ hàng",
    href: "/cart",
    icon: ShoppingCart,
    activePrefixes: ["/cart"],
  },
  {
    label: "Đơn hàng",
    href: "/orders",
    icon: ClipboardList,
    activePrefixes: ["/orders"],
  },
  {
    label: "Thông báo",
    href: "/notifications",
    icon: Bell,
    activePrefixes: ["/notifications"],
  },
  {
    label: "AI",
    href: "/ai",
    icon: Bot,
    activePrefixes: ["/ai", "/ai-recommend"],
  },
  {
    label: "Hồ sơ",
    href: "/profile",
    icon: UserRound,
    activePrefixes: ["/profile"],
  },
];

function isItemActive(pathname: string, prefixes: string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function CustomerBottomNav({
  aiEnabled = true,
  initialCartItemCount,
}: {
  aiEnabled?: boolean;
  initialCartItemCount: number;
}) {
  const pathname = usePathname();
  const [cartItemCount, setCartItemCount] = useState(initialCartItemCount);
  const navItems = aiEnabled
    ? bottomNavItems
    : bottomNavItems.filter((item) => item.href !== "/ai");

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
          const isActive = isItemActive(pathname, item.activePrefixes);
          const isCart = item.href === "/cart";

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
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
