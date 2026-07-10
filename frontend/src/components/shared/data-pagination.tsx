"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";

type DataPaginationProps = {
  isLoading?: boolean;
  itemLabel?: string;
  limit: number;
  limitOptions?: number[];
  onPaginationChange?: (params: { limit: number; page: number }) => void;
  page: number;
  totalItems: number;
  totalPages: number;
};

function parsePositiveInt(value: string | null, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : fallback;
}

export function DataPagination({
  isLoading = false,
  itemLabel = "mục",
  limit,
  limitOptions,
  onPaginationChange,
  page,
  totalItems,
  totalPages,
}: DataPaginationProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const safeTotalPages = Math.max(totalPages, 1);
  const safePage = Math.min(Math.max(page, 1), safeTotalPages);
  const from = totalItems === 0 ? 0 : (safePage - 1) * limit + 1;
  const to = Math.min(safePage * limit, totalItems);
  const canGoPrevious = safePage > 1;
  const canGoNext = safePage < safeTotalPages;
  const isDisabled = isPending || isLoading;

  function updateParams(values: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(values).forEach(([key, value]) => {
      params.set(key, value);
    });

    const nextPage = parsePositiveInt(params.get("page"), safePage);
    const nextLimit = parsePositiveInt(params.get("limit"), limit);

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
    onPaginationChange?.({ limit: nextLimit, page: nextPage });
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-sm text-muted-foreground shadow-sm shadow-stone-950/5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        Hiển thị {from}-{to} trong tổng {totalItems} {itemLabel}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {limitOptions?.length ? (
          <label className="flex items-center gap-2">
            <span>Số dòng</span>
            <select
              className="h-11 rounded-lg border border-input bg-card px-3 text-sm lg:h-9"
              disabled={isDisabled}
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
        <div className="flex items-center justify-between gap-3">
          <Button
            disabled={!canGoPrevious || isDisabled}
            onClick={() => updateParams({ page: String(safePage - 1) })}
            size="sm"
            type="button"
            variant="outline"
          >
            <ChevronLeft className="size-4" />
            Trước
          </Button>
          <span className="whitespace-nowrap font-medium text-foreground">
            Trang {safePage} / {safeTotalPages}
          </span>
          <Button
            disabled={!canGoNext || isDisabled}
            onClick={() => updateParams({ page: String(safePage + 1) })}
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
