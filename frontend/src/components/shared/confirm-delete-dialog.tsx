"use client";

import type { ReactElement, ReactNode } from "react";
import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { appToast } from "@/lib/toast";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/shared/loading-button";
import type { ActionResult } from "@/lib/api-error";

type ConfirmDeleteDialogProps = {
  action?: (formData: FormData) => Promise<ActionResult | void> | ActionResult | void;
  cancelText?: string;
  confirmText?: string;
  description?: ReactNode;
  formFields?: ReactNode;
  loading?: boolean;
  loadingText?: string;
  onConfirm?: () => Promise<void> | void;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  successText?: string | null;
  title?: string;
  trigger?: ReactElement;
};

export function ConfirmDeleteDialog({
  action,
  cancelText = "Huỷ",
  confirmText = "Xoá",
  description = "Bạn có chắc chắn muốn xoá mục này không?",
  formFields,
  loading,
  loadingText = "Đang xoá...",
  onConfirm,
  onOpenChange,
  open,
  successText = "Xoá thành công",
  title = "Xác nhận xoá",
  trigger,
}: ConfirmDeleteDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [internalLoading, setInternalLoading] = useState(false);
  const isControlled = open !== undefined;
  const dialogOpen = isControlled ? open : internalOpen;
  const setDialogOpen = onOpenChange ?? setInternalOpen;
  const isLoading = loading ?? internalLoading;

  async function handleConfirm() {
    if (!onConfirm || isLoading) return;

    try {
      setInternalLoading(true);
      await onConfirm();
      if (successText) appToast.success(successText);
      setDialogOpen(false);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Không thể xoá dữ liệu.";
      appToast.error(message);
    } finally {
      setInternalLoading(false);
    }
  }

  return (
    <AlertDialog
      open={dialogOpen}
      onOpenChange={(nextOpen) => {
        if (!isLoading) setDialogOpen(nextOpen);
      }}
    >
      {trigger ? <AlertDialogTrigger render={trigger} /> : null}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {action ? (
          <form
            action={async (formData) => {
              try {
                const result = await action(formData);
                if (result && !result.success) {
                  appToast.error(result.error);
                  return;
                }
                if (result?.success && result.message) {
                  appToast.success(result.message);
                } else if (successText) {
                  appToast.success(successText);
                }
                setDialogOpen(false);
              } catch (error) {
                const message =
                  error instanceof Error
                    ? error.message
                    : "Không thể xoá dữ liệu.";
                appToast.error(message);
              }
            }}
            className="space-y-4"
          >
            {formFields}
            <AlertDialogFooter>
              <AlertDialogCancel
                render={
                  <Button disabled={isLoading} type="button" variant="outline" />
                }
              >
                {cancelText}
              </AlertDialogCancel>
              <SubmitButton
                loadingText={loadingText}
                type="submit"
                variant="destructive"
              >
                <Trash2 className="size-4" />
                {confirmText}
              </SubmitButton>
            </AlertDialogFooter>
          </form>
        ) : (
          <AlertDialogFooter>
            <AlertDialogCancel
              render={
                <Button disabled={isLoading} type="button" variant="outline" />
              }
            >
              {cancelText}
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={isLoading}
              onClick={handleConfirm}
              type="button"
              variant="destructive"
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
              {isLoading ? loadingText : confirmText}
            </AlertDialogAction>
          </AlertDialogFooter>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
