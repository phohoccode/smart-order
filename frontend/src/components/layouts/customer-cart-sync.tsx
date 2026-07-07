"use client";

import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { getCartUpdatedEventDetail } from "@/features/shop/cart-count";
import type { Cart } from "@/features/shop/types";
import { API_BASE_URL, readApiResponse } from "@/lib/api";

function emitCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: getCartUpdatedEventDetail(cart),
    }),
  );
}

export function CustomerCartSync() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const role = session?.user.role;

  useEffect(() => {
    if (status === "loading") return;

    if (status === "authenticated" && role !== "CUSTOMER") {
      window.dispatchEvent(
        new CustomEvent("smartorder:cart-updated", {
          detail: { itemCount: 0, cartItemCount: 0, cartTotalQuantity: 0 },
        }),
      );
      return;
    }

    if (!accessToken) return;

    const controller = new AbortController();

    void fetch(`${API_BASE_URL}/cart`, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) return null;
        return readApiResponse<Cart>(response);
      })
      .then((cart) => {
        if (cart) emitCartUpdated(cart);
      })
      .catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      });

    return () => controller.abort();
  }, [accessToken, pathname, role, status]);

  return null;
}
