"use client";

import { FormEvent, useState, useTransition } from "react";
import { Filter, Loader2 } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AuditLogFilter({
  initialAction = "",
  initialEntity = "",
}: {
  initialAction?: string;
  initialEntity?: string;
}) {
  const [action, setAction] = useState(initialAction);
  const [entity, setEntity] = useState(initialEntity);
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleFilter() {
    const params = new URLSearchParams(searchParams.toString());
    const nextEntity = entity.trim();
    const nextAction = action.trim();

    if (nextEntity) params.set("entity", nextEntity);
    else params.delete("entity");

    if (nextAction) params.set("action", nextAction);
    else params.delete("action");

    params.set("page", "1");

    startTransition(() => {
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname);
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isPending) handleFilter();
  }

  return (
    <form
      className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm shadow-stone-950/5 lg:flex-row lg:items-center"
      onSubmit={handleSubmit}
    >
      <Input
        className="h-11 lg:w-64"
        name="entity"
        onChange={(event) => setEntity(event.target.value)}
        placeholder="Đối tượng, ví dụ PRODUCT"
        value={entity}
      />
      <Input
        className="h-11 lg:w-64"
        name="action"
        onChange={(event) => setAction(event.target.value)}
        placeholder="Hành động, ví dụ PRODUCT_CREATED"
        value={action}
      />
      <Button
        className="h-11 w-full lg:w-32"
        disabled={isPending}
        type="submit"
      >
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Filter className="size-4" />
        )}
        {isPending ? "Đang lọc..." : "Lọc"}
      </Button>
    </form>
  );
}
