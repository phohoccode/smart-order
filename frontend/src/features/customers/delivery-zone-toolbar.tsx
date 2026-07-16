"use client";

import { useState, useTransition } from "react";
import { Filter, RefreshCw } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AdminToolbar } from "@/components/admin/layout";
import { Button } from "@/components/ui/button";

export function DeliveryZoneToolbar({
  initialActive,
}: {
  initialActive: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [active, setActive] = useState(initialActive);

  function applyFilter() {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (active) params.set("active", active);
      else params.delete("active");

      params.set("page", "1");
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  return (
    <AdminToolbar className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-muted-foreground">
        Lọc danh sách theo trạng thái phục vụ.
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
          onChange={(event) => setActive(event.target.value)}
          value={active}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="true">Đang bật</option>
          <option value="false">Đã tắt</option>
        </select>
        <Button disabled={isPending} onClick={applyFilter} type="button">
          <Filter className="size-4" />
          {isPending ? "Đang lọc..." : "Lọc"}
        </Button>
        <Button
          disabled={isPending}
          onClick={() => router.refresh()}
          type="button"
          variant="outline"
        >
          <RefreshCw className="size-4" />
          Làm mới
        </Button>
      </div>
    </AdminToolbar>
  );
}
