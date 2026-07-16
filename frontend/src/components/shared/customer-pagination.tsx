import { DataPagination } from "@/components/shared/data-pagination";

export function CustomerPagination({
  isLoading = false,
  itemLabel,
  limit,
  limitOptions,
  onPaginationChange,
  page,
  total,
  totalPages,
}: {
  isLoading?: boolean;
  itemLabel: string;
  limit: number;
  limitOptions?: number[];
  onPaginationChange?: (params: { limit: number; page: number }) => void;
  page: number;
  total: number;
  totalPages: number;
}) {
  return (
    <DataPagination
      isLoading={isLoading}
      itemLabel={itemLabel}
      limit={limit}
      limitOptions={limitOptions}
      onPaginationChange={onPaginationChange}
      page={page}
      totalItems={total}
      totalPages={totalPages}
    />
  );
}
