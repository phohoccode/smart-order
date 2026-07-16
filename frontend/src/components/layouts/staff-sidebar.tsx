"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartColumn,
  ChefHat,
  ClipboardList,
  Clock,
  MapPin,
  Menu,
  Package,
  Store,
  TicketPercent,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type StaffNavItem = {
  href: string;
  icon: LucideIcon;
  label: string;
  permission: string | null;
};

const staffNavItems: StaffNavItem[] = [
  {
    label: "Đơn hàng",
    href: "/staff/orders",
    icon: ClipboardList,
    permission: "orders:manage",
  },
  {
    label: "Bếp",
    href: "/staff/kitchen",
    icon: ChefHat,
    permission: "orders:manage",
  },
  {
    label: "Sản phẩm",
    href: "/staff/products",
    icon: Package,
    permission: "products:manage",
  },
  {
    label: "Khách hàng",
    href: "/staff/customers",
    icon: Users,
    permission: "customers:manage",
  },
  {
    label: "Doanh thu",
    href: "/staff/revenue",
    icon: ChartColumn,
    permission: "revenue:view",
  },
  {
    label: "Khu vực giao hàng",
    href: "/staff/delivery-zones",
    icon: MapPin,
    permission: "delivery-zones:manage",
  },
  {
    label: "Khuyến mãi",
    href: "/staff/promotions",
    icon: TicketPercent,
    permission: "promotions:manage",
  },
  {
    label: "Nhân viên",
    href: "/staff/team",
    icon: UserCog,
    permission: "staff:manage",
  },
  {
    label: "Bán hàng tại quầy",
    href: "/staff/pos",
    icon: Store,
    permission: "pos:use",
  },
  {
    label: "Chấm công",
    href: "/staff/attendance",
    icon: Clock,
    permission: null,
  },
];

function getVisibleStaffNavItems(permissions: string[]) {
  const permissionSet = new Set(permissions);

  return staffNavItems.filter(
    (item) => item.permission === null || permissionSet.has(item.permission),
  );
}

function StaffNavList({
  onNavigate,
  permissions,
}: {
  onNavigate?: () => void;
  permissions: string[];
}) {
  const pathname = usePathname();
  const visibleItems = getVisibleStaffNavItems(permissions);

  return (
    <nav className="space-y-1 p-3">
      {visibleItems.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            className={cn(
              "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground lg:h-10",
              isActive &&
                "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm shadow-primary/10 [&_svg]:text-sidebar-primary",
            )}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            <Icon className="size-5 lg:size-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function StaffSidebar({
  permissions,
  systemName = "SmartOrder",
}: {
  permissions: string[];
  systemName?: string;
}) {
  return (
    <aside className="hidden h-screen w-60 shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-sidebar-border px-5">
        <Link
          className="text-lg font-semibold text-sidebar-foreground"
          href="/staff/attendance"
        >
          Nhân viên {systemName}
        </Link>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <StaffNavList permissions={permissions} />
      </div>
    </aside>
  );
}

export function StaffMobileSidebar({
  permissions,
  systemName = "SmartOrder",
}: {
  permissions: string[];
  systemName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        aria-label="Mở menu nhân viên"
        className="lg:hidden"
        onClick={() => setOpen(true)}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Menu className="size-5" />
      </Button>
      <SheetContent
        className="w-[90vw] max-w-sm gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground"
        side="left"
      >
        <SheetHeader className="border-b border-sidebar-border px-5 py-4 text-left">
          <SheetTitle className="text-sidebar-foreground">
            {systemName}
          </SheetTitle>
          <SheetDescription>Khu vực nhân viên</SheetDescription>
        </SheetHeader>
        <StaffNavList
          onNavigate={() => setOpen(false)}
          permissions={permissions}
        />
      </SheetContent>
    </Sheet>
  );
}
