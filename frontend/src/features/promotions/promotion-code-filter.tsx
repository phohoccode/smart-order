"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { LoadingButton } from "@/components/shared/loading-button";
import { Input } from "@/components/ui/input";

export function PromotionCodeFilter({
  initialCode,
}: {
  initialCode: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [promotionCode, setPromotionCode] = useState(initialCode);

  function applyPromotionCode() {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      const code = promotionCode.trim().toUpperCase();
      if (code) params.set("promotionCode", code);
      else params.delete("promotionCode");

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  return (
    <div className="flex gap-2">
      <Input
        id="promotionCodeLoc"
        onChange={(event) => setPromotionCode(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            applyPromotionCode();
          }
        }}
        placeholder="CODE"
        value={promotionCode}
      />
      <LoadingButton
        loading={isPending}
        loadingText="Đang áp dụng..."
        onClick={applyPromotionCode}
        type="button"
        variant="outline"
      >
        Áp dụng
      </LoadingButton>
    </div>
  );
}
