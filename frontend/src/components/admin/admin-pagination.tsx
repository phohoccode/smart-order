"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";

export function AdminPagination({
  itemLabel = "mục",
  limit,
  limitOptions,
  page,
  total,
  totalPages,
}: {
  itemLabel?: string;
  limit: number;
  limitOptions?: number[];
  page: number;
  total: number;
  totalPages: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const safeTotalPages = Math.max(totalPages, 1);
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);
  const canGoPrevious = page > 1;
  const canGoNext = page < safeTotalPages;

  function updateParams(values: Record<string, string>) {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(values).forEach(([key, value]) => params.set(key, value));

      router.replace(`${pathname}?${params.toString()}`, {
        scroll: false,
      });
    });
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-sm text-muted-foreground shadow-sm shadow-stone-950/5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        Hiển thị {from}-{to} trong tổng {total} {itemLabel}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {limitOptions?.length ? (
          <label className="flex items-center gap-2">
            <span>Số dòng</span>
            <select
              className="h-9 rounded-lg border border-input bg-card px-2 text-sm"
              disabled={isPending}
              onChange={(event) =>
                updateParams({ limit: event.target.value, page: "1" })
              }
              value={String(limit)}
            >
              {limitOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <div className="flex items-center gap-3">
          <Button
            disabled={!canGoPrevious || isPending}
            onClick={() => updateParams({ page: String(page - 1) })}
            size="sm"
            type="button"
            variant="outline"
          >
            <ChevronLeft className="size-4" />
            Trước
          </Button>
          <span className="font-medium text-foreground">
            Trang {page} / {safeTotalPages}
          </span>
          <Button
            disabled={!canGoNext || isPending}
            onClick={() => updateParams({ page: String(page + 1) })}
            size="sm"
            type="button"
            variant="outline"
          >
            Sau
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
