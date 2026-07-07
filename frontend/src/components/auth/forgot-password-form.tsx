"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { AlertCircle, ArrowLeft, Loader2, Mail, ShoppingBag } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { forgotPassword } from "@/features/auth/api";
import { appToast } from "@/lib/toast";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ForgotPasswordForm({
  systemName = "SmartOrder",
}: {
  systemName?: string;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationError = useMemo(() => {
    if (!isEmail(email.trim())) return "Email không đúng định dạng.";
    return "";
  }, [email]);
  const canSubmit = !isSubmitting && !validationError;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      setError(validationError);
      return;
    }

    setError("");
    setMessage("");
    setIsSubmitting(true);
    try {
      const result = await forgotPassword({ email: email.trim() });
      setMessage(result.message);
      appToast.success("Đã tiếp nhận yêu cầu đặt lại mật khẩu.");
    } catch (err) {
      const text =
        err instanceof Error
          ? err.message
          : "Không thể gửi yêu cầu đặt lại mật khẩu.";
      setError(text);
      appToast.error(text);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-orange-950/10 lg:grid-cols-[1fr_480px]">
      <section className="relative hidden overflow-hidden bg-accent/70 p-8 lg:block">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <ShoppingBag className="size-5" />
          </span>
          {systemName}
        </div>
        <div className="mt-20 max-w-md space-y-4">
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            Khôi phục quyền truy cập tài khoản.
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Nhập email đã đăng ký. Nếu tài khoản tồn tại, hệ thống sẽ gửi liên
            kết đặt lại mật khẩu có hiệu lực trong 15 phút.
          </p>
        </div>
      </section>

      <Card className="rounded-none border-0 bg-card shadow-none ring-0">
        <CardHeader className="space-y-5 p-6 pb-2 sm:p-8 sm:pb-3">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
              <ShoppingBag className="size-5" />
            </span>
            <span className="text-lg font-semibold">{systemName}</span>
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-semibold tracking-normal">
              Quên mật khẩu
            </CardTitle>
            <CardDescription>
              Gửi liên kết đặt lại mật khẩu tới email tài khoản.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="email">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete="email"
                  className="h-11 pl-9"
                  id="email"
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="customer@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>
            </div>

            {error ? (
              <Alert
                className="border-destructive/30 bg-destructive/10"
                variant="destructive"
              >
                <AlertCircle className="size-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            {message ? (
              <Alert className="border-emerald-200 bg-emerald-50 text-emerald-800">
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ) : null}

            <Button className="h-11 w-full" disabled={!canSubmit} type="submit">
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              {isSubmitting ? "Đang gửi..." : "Gửi liên kết đặt lại mật khẩu"}
            </Button>
          </form>

          <Link
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            href="/login"
          >
            <ArrowLeft className="size-4" />
            Quay lại đăng nhập
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
