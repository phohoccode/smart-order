"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { appToast } from "@/lib/toast";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import {
  clearCartAction,
  removeCartItemAction,
  updateCartItemQuantityAction,
} from "@/features/shop/actions";
import { getCartUpdatedEventDetail } from "@/features/shop/cart-count";
import type { Cart } from "@/features/shop/types";

function emitCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: getCartUpdatedEventDetail(cart),
    }),
  );
}

function getCartErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error ?? "");

  if (message.includes("exceeds stock") || message.includes("vượt quá")) {
    return "Số lượng vượt quá tồn kho.";
  }

  if (message.includes("Unauthorized")) {
    return "Vui lòng đăng nhập để tiếp tục.";
  }

  if (message.includes("Forbidden")) {
    return "Bạn không có quyền thực hiện thao tác này.";
  }

  return "Không thể cập nhật giỏ hàng.";
}

type CartQuantityButtonProps = {
  disabled?: boolean;
  itemId: string;
  nextQuantity: number;
  type: "decrease" | "increase";
};

export function CartQuantityButton({
  disabled,
  itemId,
  nextQuantity,
  type,
}: CartQuantityButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const Icon = type === "increase" ? Plus : Minus;

  function handleClick() {
    if (disabled || isPending) return;

    startTransition(async () => {
      try {
        const cart = await updateCartItemQuantityAction(itemId, nextQuantity);
        emitCartUpdated(cart);
        router.refresh();
      } catch (error) {
        appToast.error(getCartErrorMessage(error));
      }
    });
  }

  return (
    <Button
      aria-label={type === "increase" ? "Tăng số lượng" : "Giảm số lượng"}
      disabled={disabled || isPending}
      onClick={handleClick}
      size="icon-sm"
      type="button"
      variant="outline"
    >
      {isPending ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Icon className="size-4" />
      )}
    </Button>
  );
}

type RemoveCartItemButtonProps = {
  itemId: string;
};

export function RemoveCartItemButton({ itemId }: RemoveCartItemButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <ConfirmDeleteDialog
      cancelText="Huỷ"
      confirmText="Xoá"
      description="Bạn có chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng không?"
      loading={isDeleting}
      loadingText="Đang xoá..."
      onConfirm={async () => {
        try {
          setIsDeleting(true);
          const cart = await removeCartItemAction(itemId);
          emitCartUpdated(cart);
          router.refresh();
        } catch (error) {
          throw new Error(getCartErrorMessage(error));
        } finally {
          setIsDeleting(false);
        }
      }}
      successText="Đã xoá sản phẩm khỏi giỏ hàng."
      title="Xác nhận xoá"
      trigger={
        <Button size="sm" type="button" variant="outline">
          <Trash2 className="size-4" />
          Xoá
        </Button>
      }
    />
  );
}

export function ClearCartButton() {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <ConfirmDeleteDialog
      cancelText="Huỷ"
      confirmText="Xoá"
      description="Bạn có chắc chắn muốn xoá toàn bộ giỏ hàng không?"
      loading={isDeleting}
      loadingText="Đang xoá..."
      onConfirm={async () => {
        try {
          setIsDeleting(true);
          const cart = await clearCartAction();
          emitCartUpdated(cart);
          router.refresh();
        } catch (error) {
          throw new Error(getCartErrorMessage(error));
        } finally {
          setIsDeleting(false);
        }
      }}
      successText="Đã xoá toàn bộ giỏ hàng."
      title="Xác nhận xoá"
      trigger={
        <Button type="button" variant="outline">
          <Trash2 className="size-4" />
          Xoá giỏ hàng
        </Button>
      }
    />
  );
}
