"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import {
  Bot,
  ClipboardList,
  History,
  LogIn,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";

const customerNavProduct = [
  { label: "Sản phẩm", href: "/products", icon: ShoppingBag },
  { label: "Giỏ hàng", href: "/cart", icon: ShoppingCart },
  { label: "Đơn hàng", href: "/orders", icon: ClipboardList },
  { label: "Lịch sử", href: "/history", icon: History },
  { label: "Hồ sơ", href: "/profile", icon: UserRound },
];

const aiNavItem = { label: "AI", href: "/ai", icon: Bot };

export function CustomerHeader({
  aiEnabled = true,
  initialCartItemCount,
  isSignedIn,
  systemName = "SmartOrder",
}: {
  aiEnabled?: boolean;
  initialCartItemCount: number;
  isSignedIn: boolean;
  systemName?: string;
}) {
  const pathname = usePathname();
  const { status } = useSession();
  const isAuthenticated =
    status === "authenticated" || (status === "loading" && isSignedIn);
  const [cartItemCount, setCartItemCount] = useState(initialCartItemCount);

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

  const navItems = aiEnabled
    ? [...customerNavProduct, aiNavItem]
    : customerNavProduct;

  return (
    <header className="sticky top-0 z-20 border-b bg-card/90 shadow-sm shadow-stone-950/5 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          className="shrink-0 text-lg font-semibold text-foreground flex items-center gap-2"
          href="/"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="size-4" />
          </span>
          {systemName}
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const isCart = item.href === "/cart";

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
              </Link>
            );
          })}
        </nav>
        {isAuthenticated ? (
          <AccountMenu />
        ) : (
          <Link
            className="flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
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
