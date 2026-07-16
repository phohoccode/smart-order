"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { LogIn, ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AccountMenu } from "./account-menu";

const navItems = [
  { label: "Danh mục", href: "#categories" },
  { label: "Sản phẩm", href: "/products" },
  { label: "Quy trình", href: "#process" },
  { label: "Giao hàng", href: "#delivery" },
];

export function PublicHeader({ systemName = "SmartOrder" }: { systemName?: string }) {
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <header className="sticky top-0 z-20 border-b bg-card/90 shadow-sm shadow-stone-950/5 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <Link className="flex h-11 min-w-0 max-w-[calc(100vw-9rem)] items-center gap-2 truncate text-lg font-semibold sm:max-w-none" href="/">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShoppingBag className="size-4" />
          </span>
          <span className="truncate">{systemName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              className="flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {!isAuthenticated ? (
            <Link className={buttonVariants({ variant: "ghost" })} href="/login">
              <LogIn className="size-4" />
              Đăng nhập
            </Link>
          ) : null}

          {isAuthenticated ? <AccountMenu /> : null}
        </div>
      </div>
    </header>
  );
}
