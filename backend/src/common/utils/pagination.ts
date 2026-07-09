export type PaginationInput = {
  page?: number | string | null;
  limit?: number | string | null;
};

export type PaginationOptions = {
  defaultLimit?: number;
  maxLimit?: number;
};

export type PaginationResult = {
  page: number;
  limit: number;
  skip: number;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

export function parsePagination(
  input: PaginationInput = {},
  options: PaginationOptions = {},
): PaginationResult {
  const defaultLimit = options.defaultLimit ?? 10;
  const maxLimit = options.maxLimit ?? 50;
  const requestedPage = Number(input.page ?? 1);
  const requestedLimit = Number(input.limit ?? defaultLimit);
  const page =
    Number.isFinite(requestedPage) && requestedPage > 0
      ? Math.floor(requestedPage)
      : 1;
  const limit =
    Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(Math.floor(requestedLimit), maxLimit)
      : defaultLimit;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

export function buildPaginationMeta(
  pagination: Pick<PaginationResult, 'page' | 'limit'>,
  totalItems: number,
): PaginationMeta {
  const totalPages = Math.ceil(totalItems / pagination.limit);

  return {
    page: pagination.page,
    limit: pagination.limit,
    total: totalItems,
    totalItems,
    totalPages,
    hasNext: pagination.page < totalPages,
    hasPrevious: pagination.page > 1,
  };
}
