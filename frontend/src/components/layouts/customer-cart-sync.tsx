"use client";

import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { syncAuthenticatedCartAction } from "@/features/shop/actions";
import { getCartUpdatedEventDetail } from "@/features/shop/cart-count";
import type { Cart } from "@/features/shop/types";
import { notifyAuthExpiredIfNeeded } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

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

    let active = true;

    void syncAuthenticatedCartAction().then((result) => {
      if (!active) return;

      if (result.success) {
        if (result.data) emitCartUpdated(result.data);
        return;
      }

      if (!notifyAuthExpiredIfNeeded(result.statusCode, result.message)) {
        appToast.error(result.message);
      }
    });

    return () => {
      active = false;
    };
  }, [accessToken, pathname, role, status]);

  return null;
}
