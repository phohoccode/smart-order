import { DataPagination } from "@/components/shared/data-pagination";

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
  return (
    <DataPagination
      itemLabel={itemLabel}
      limit={limit}
      limitOptions={limitOptions}
      page={page}
      totalItems={total}
      totalPages={totalPages}
    />
  );
}
