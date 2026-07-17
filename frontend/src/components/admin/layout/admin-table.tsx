import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingRegion, TableSkeleton } from "@/components/shared/loading-skeletons";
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
  columns = 5,
  rows = 5,
}: {
  columns?: number;
  rows?: number;
}) {
  return (
    <LoadingRegion>
      <TableSkeleton columns={columns} rows={rows} />
    </LoadingRegion>
  );
}
