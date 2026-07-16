import { apiFetchResult } from "@/lib/api";
import type { Payment } from "./types";

export async function getPaymentsByOrderClient({
  accessToken,
  orderId,
  signal,
}: {
  accessToken: string;
  orderId: string;
  signal?: AbortSignal;
}) {
  const result = await apiFetchResult<Payment[]>(`/payments/order/${orderId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });

  return result.success ? result.data : null;
}
