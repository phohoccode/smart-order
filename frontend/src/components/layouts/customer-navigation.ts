"use client";

import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Bot,
  ClipboardList,
  Heart,
  ShoppingBag,
  ShoppingCart,
  UserRound,
} from "lucide-react";

export type CustomerNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  activePrefixes: string[];
};

const customerNavItems: CustomerNavItem[] = [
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
    label: "Đơn hàng của tôi",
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

export function getCustomerNavItems(aiEnabled = true) {
  return aiEnabled
    ? customerNavItems
    : customerNavItems.filter((item) => item.href !== "/ai");
}

export function isCustomerNavItemActive(
  pathname: string,
  item: Pick<CustomerNavItem, "href" | "activePrefixes">,
) {
  return item.activePrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
