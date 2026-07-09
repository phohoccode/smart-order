"use client";

import { FormEvent, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Filter, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CategoryToolbar({
  initialIsActive,
  initialSearch,
}: {
  initialIsActive: string;
  initialSearch: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(initialSearch);
  const [isActive, setIsActive] = useState(initialIsActive);

  function applyFilter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      const trimmedSearch = search.trim();

      if (trimmedSearch) params.set("search", trimmedSearch);
      else params.delete("search");

      if (isActive) params.set("isActive", isActive);
      else params.delete("isActive");

      params.set("page", "1");
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  return (
    <form
      className="grid gap-3 rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5 md:grid-cols-[minmax(0,1fr)_220px_auto_auto]"
      onSubmit={applyFilter}
    >
      <Input
        name="search"
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Tìm kiếm danh mục"
        value={search}
      />
      <select
        className="h-11 rounded-lg border border-input bg-card px-3 text-sm"
        name="isActive"
        onChange={(event) => setIsActive(event.target.value)}
        value={isActive}
      >
        <option value="">Tất cả trạng thái</option>
        <option value="true">Đang hoạt động</option>
        <option value="false">Tạm ẩn</option>
      </select>
      <Button disabled={isPending} type="submit">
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
    </form>
  );
}
