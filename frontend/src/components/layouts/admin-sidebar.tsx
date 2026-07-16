"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartColumn,
  ClipboardList,
  Folders,
  Home,
  Images,
  LayoutDashboard,
  MapPin,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  TicketPercent,
  UserRound,
  Users,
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

const adminNavItems = [
  { label: "Trang chủ", href: "/", icon: Home },
  { label: "Tổng quan", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Danh mục", href: "/admin/categories", icon: Folders },
  { label: "Sản phẩm", href: "/admin/products", icon: Package },
  { label: "Banner", href: "/admin/banners", icon: Images },
  { label: "Nhân viên", href: "/admin/staff", icon: Users },
  { label: "Khách hàng", href: "/admin/customers", icon: UserRound },
  { label: "Doanh thu", href: "/admin/revenue", icon: ChartColumn },
  { label: "Khu vực giao hàng", href: "/admin/delivery-zones", icon: MapPin },
  { label: "Khuyến mãi", href: "/admin/promotions", icon: TicketPercent },
  { label: "Đơn hàng", href: "/admin/orders", icon: ShoppingCart },
  { label: "Nhật ký thao tác", href: "/admin/audit-logs", icon: ClipboardList },
  { label: "Cài đặt", href: "/admin/settings", icon: Settings },
];

function AdminNavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1 p-3">
      {adminNavItems.map((item) => {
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

export function AdminSidebar({
  systemName = "SmartOrder",
}: {
  systemName?: string;
}) {
  return (
    <aside className="hidden h-screen w-64 shrink-0 overflow-hidden flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 shrink-0 items-center border-b border-sidebar-border px-5">
        <Link
          className="text-lg font-semibold text-sidebar-foreground"
          href="/admin/dashboard"
        >
          {systemName}
        </Link>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <AdminNavList />
      </div>
    </aside>
  );
}

export function AdminMobileSidebar({
  systemName = "SmartOrder",
}: {
  systemName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        aria-label="Mở menu quản trị"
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
          <SheetDescription>Không gian quản trị</SheetDescription>
        </SheetHeader>
        <AdminNavList onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
