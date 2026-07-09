"use client";

import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useRef } from "react";
import { appToast } from "@/lib/toast";

export function AuthExpiredHandler() {
  const router = useRouter();
  const handlingRef = useRef(false);

  useEffect(() => {
    function handleAuthExpired(event: Event) {
      if (handlingRef.current) return;

      handlingRef.current = true;
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      const callbackUrl = `${window.location.pathname}${window.location.search}`;

      appToast.error(
        detail?.message ??
          "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
      );
      appToast.info("Vui lòng đăng nhập lại.");

      void signOut({ redirect: false }).finally(() => {
        router.push(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
      });
    }

    window.addEventListener("smartorder:auth-expired", handleAuthExpired);
    return () =>
      window.removeEventListener("smartorder:auth-expired", handleAuthExpired);
  }, [router]);

  return null;
}
