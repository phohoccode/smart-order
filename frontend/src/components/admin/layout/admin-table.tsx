import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";

export function AdminTable({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-lg border bg-card", className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">{children}</table>
      </div>
    </div>
  );
}

export function AdminEmptyState({
  action,
  description,
  title = "Không có dữ liệu",
}: {
  action?: ReactNode;
  description?: string;
  title?: string;
}) {
  return <EmptyState actions={action} description={description} title={title} />;
}

export function AdminLoading({
  rows = 5,
}: {
  rows?: number;
}) {
  return (
    <div className="space-y-3 rounded-lg border bg-card p-4">
      {Array.from({ length: rows }).map((_, index) => (
        <div className="h-12 animate-pulse rounded-lg bg-muted" key={index} />
      ))}
    </div>
  );
}
