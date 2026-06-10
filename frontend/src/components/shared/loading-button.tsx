"use client";

import type React from "react";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type ButtonProps = React.ComponentProps<typeof Button>;

export function LoadingButton({
  children,
  disabled,
  loading,
  loadingText = "Đang xử lý...",
  ...props
}: ButtonProps & {
  loading?: boolean;
  loadingText?: string;
}) {
  return (
    <Button disabled={disabled || loading} {...props}>
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {loading ? loadingText : children}
    </Button>
  );
}

export function SubmitButton({
  children,
  disabled,
  loadingText = "Đang xử lý...",
  ...props
}: ButtonProps & {
  loadingText?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <LoadingButton disabled={disabled || pending} loading={pending} loadingText={loadingText} {...props}>
      {children}
    </LoadingButton>
  );
}

export function OneShotSubmitButton({
  children,
  disabled,
  loadingText = "Đang xử lý...",
  onClick,
  ...props
}: ButtonProps & {
  loadingText?: string;
}) {
  const [loading, setLoading] = useState(false);

  return (
    <LoadingButton
      disabled={disabled}
      loading={loading}
      loadingText={loadingText}
      onClick={(event) => {
        if (loading || disabled) {
          event.preventDefault();
          return;
        }

        setLoading(true);
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </LoadingButton>
  );
}
