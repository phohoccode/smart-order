import { apiFetch, apiFetchResult } from "@/lib/api";
import type { Cart, PaginatedProduct } from "./types";

export async function getCartClient({
  accessToken,
  signal,
}: {
  accessToken: string;
  signal?: AbortSignal;
}) {
  const result = await apiFetchResult<Cart>("/cart", {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });

  return result.success ? result.data : null;
}

export function getPublicProductsClient(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return apiFetch<PaginatedProduct>(
    `/public/products${query ? `?${query}` : ""}`,
  );
}
