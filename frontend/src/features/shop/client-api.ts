import { apiFetch } from "@/lib/api";
import type { PaginatedProduct } from "./types";

export function getPublicProductsClient(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return apiFetch<PaginatedProduct>(
    `/public/products${query ? `?${query}` : ""}`,
  );
}
