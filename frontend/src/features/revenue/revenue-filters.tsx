"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Filter } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { RevenueRange } from "./types";

export function RevenueFilters({ range }: { range: RevenueRange }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [from, setFrom] = useState(range.from);
  const [to, setTo] = useState(range.to);

  function applyFilter() {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (from) params.set("from", from);
      else params.delete("from");
      if (to) params.set("to", to);
      else params.delete("to");

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  return (
    <form
      className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center"
      onSubmit={(event) => {
        event.preventDefault();
        applyFilter();
      }}
    >
      <Input
        aria-label="Từ ngày"
        className="sm:w-40"
        name="from"
        onChange={(event) => setFrom(event.target.value)}
        type="date"
        value={from}
      />
      <Input
        aria-label="Đến ngày"
        className="sm:w-40"
        name="to"
        onChange={(event) => setTo(event.target.value)}
        type="date"
        value={to}
      />
      <Button disabled={isPending} type="submit">
        <Filter className="mr-2 size-4" />
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}
