"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState, useTransition } from "react";

import { LoadingButton } from "@/components/shared/loading-button";
import { Input } from "@/components/ui/input";
import { API_BASE_URL, createApiRequestError } from "@/lib/api";
import { appToast } from "@/lib/toast";
import type { AvailablePromotion } from "./types";

function formatCurrency(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)}đ`;
}

function getDiscountText(promotion: AvailablePromotion) {
  if (promotion.discountType === "PERCENT") {
    return `Giảm ${Number(promotion.discountValue).toLocaleString("vi-VN")}%`;
  }

  return `Giảm ${formatCurrency(Number(promotion.discountValue))}`;
}

function getOptionLabel(promotion: AvailablePromotion) {
  const minimum = promotion.minOrderAmount
    ? ` - đơn từ ${formatCurrency(promotion.minOrderAmount)}`
    : "";

  return `${promotion.code} - ${promotion.name} (${getDiscountText(promotion)})${minimum}`;
}

export function PromotionCodeFilter({
  availablePromotions,
  initialCode,
  orderAmount,
  promotionError,
}: {
  availablePromotions: AvailablePromotion[];
  initialCode: string;
  orderAmount: number;
  promotionError?: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [isPending, startTransition] = useTransition();
  const [isApplying, setIsApplying] = useState(false);
  const [promotionCode, setPromotionCode] = useState(initialCode);
  const selectedCode = promotionCode.trim().toUpperCase();
  const selectValue = availablePromotions.some(
    (promotion) => promotion.code === selectedCode,
  )
    ? selectedCode
    : "";

  function replacePromotionCode(code?: string) {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (code) params.set("promotionCode", code);
      else params.delete("promotionCode");

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  }

  async function validatePromotionCode(code: string) {
    const response = await fetch(`${API_BASE_URL}/promotions/apply`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session?.accessToken
          ? { Authorization: `Bearer ${session.accessToken}` }
          : {}),
      },
      body: JSON.stringify({ code, orderAmount }),
    });

    if (!response.ok) {
      throw await createApiRequestError(response);
    }
  }

  async function applyPromotionCode() {
    const code = promotionCode.trim().toUpperCase();

    if (!code) {
      appToast.error("Vui lòng nhập mã khuyến mãi.");
      return;
    }

    setIsApplying(true);
    try {
      await validatePromotionCode(code);
      appToast.success("Đã áp dụng mã khuyến mãi.");
      replacePromotionCode(code);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Mã khuyến mãi không hợp lệ.";
      appToast.error(message);
    } finally {
      setIsApplying(false);
    }
  }

  function removePromotionCode() {
    setPromotionCode("");
    replacePromotionCode();
  }

  const isBusy = isPending || isApplying;

  return (
    <div className="space-y-2">
      <select
        className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm disabled:cursor-not-allowed disabled:opacity-70"
        disabled={!availablePromotions.length || isBusy}
        onChange={(event) => setPromotionCode(event.target.value)}
        value={selectValue}
      >
        <option value="">
          {availablePromotions.length
            ? "Chọn mã khuyến mãi"
            : "Hiện chưa có mã khuyến mãi khả dụng"}
        </option>
        {availablePromotions.map((promotion) => (
          <option key={promotion.id} value={promotion.code}>
            {getOptionLabel(promotion)}
          </option>
        ))}
      </select>
      <Input
        id="promotionCodeLoc"
        onChange={(event) => setPromotionCode(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            void applyPromotionCode();
          }
        }}
        placeholder="Nhập mã thủ công"
        value={promotionCode}
      />
      <div className="flex gap-2">
        <LoadingButton
          className="flex-1"
          disabled={!promotionCode.trim() || isBusy}
          loading={isBusy}
          loadingText="Đang áp dụng..."
          onClick={() => void applyPromotionCode()}
          type="button"
          variant="outline"
        >
          Áp dụng
        </LoadingButton>
        {initialCode ? (
          <LoadingButton
            disabled={isBusy}
            loading={false}
            onClick={removePromotionCode}
            type="button"
            variant="ghost"
          >
            Gỡ mã
          </LoadingButton>
        ) : null}
      </div>
      {promotionError ? (
        <div className="text-sm text-destructive">{promotionError}</div>
      ) : null}
    </div>
  );
}
