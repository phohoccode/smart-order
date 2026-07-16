"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  LockKeyhole,
  Mail,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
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
import { roleHomePath } from "@/lib/routes";
import { appToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/auth";

const ERROR_TYPES: Record<string, string> = {
  google_link_not_allowed:
    "Tài khoản quản trị hoặc nhân viên không thể tự liên kết Google từ trang khách hàng.",
  google: "Không thể đăng nhập bằng Google.",
};

function getRoleFromCallback(callbackUrl: string | null): UserRole | null {
  if (!callbackUrl) return null;
  if (callbackUrl.startsWith("/admin")) return "ADMIN";
  if (callbackUrl.startsWith("/staff")) return "STAFF";
  return null;
}

export function LoginForm({
  storeDescription,
  systemName = "SmartOrder",
}: {
  storeDescription?: string;
  systemName?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const showDemoAccounts =
    process.env.NODE_ENV !== "production" ||
    process.env.NEXT_PUBLIC_SHOW_DEMO_ACCOUNTS === "true";
  const introDescription =
    storeDescription ||
    "Một tài khoản để vận hành cửa hàng, xử lý đơn, kiểm tra doanh thu và hỗ trợ khách hàng trong cùng một hệ thống.";

  const canSubmit = useMemo(
    () =>
      identifier.trim().length > 0 &&
      password.trim().length > 0 &&
      !isSubmitting,
    [identifier, password, isSubmitting],
  );

  useEffect(() => {
    if (searchParams.get("registered") === "1") {
      appToast.success("Đăng ký thành công. Vui lòng đăng nhập.");
    }

    if (searchParams.get("reset") === "1") {
      appToast.success("Mật khẩu đã được đặt lại. Vui lòng đăng nhập.");
    }

    if (searchParams.get("error") === "google") {
      if (searchParams.get("error_code") === "google_link_not_allowed") {
        appToast.error(ERROR_TYPES["google_link_not_allowed"]);
      } else {
        appToast.error(ERROR_TYPES["google"]);
      }
    }
  }, [searchParams]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || !canSubmit) return;

    try {
      setError("");
      setIsSubmitting(true);

      const result = await signIn("credentials", {
        identifier,
        password,
        redirect: false,
      });

      if (!result?.ok) {
        setError("Email, số điện thoại hoặc mật khẩu không đúng.");
        return;
      }

      const session = await getSession();
      const role = getRoleFromCallback(callbackUrl) ?? session?.user.role;
      router.push(callbackUrl ?? (role ? roleHomePath[role] : "/products"));
      router.refresh();
    } catch {
      setError("Có lỗi xảy ra khi đăng nhập. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onGoogleLogin() {
    setIsGoogleLoading(true);
    await signIn("google", { callbackUrl: "/auth/redirect" });
  }

  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-orange-950/10 lg:grid-cols-[1fr_480px]">
      <section className="relative hidden overflow-hidden bg-accent/70 p-8 lg:block">
        <div className="absolute right-8 top-8 flex size-14 items-center justify-center rounded-2xl bg-card/80 text-primary shadow-sm shadow-stone-950/5">
          <QrCode className="size-7" />
        </div>
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <ShoppingBag className="size-5" />
          </span>
          {systemName}
        </div>

        <div className="mt-20 max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-xs font-medium text-accent-foreground">
            <ShieldCheck className="size-3.5" />
            Truy cập an toàn
          </div>
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            Quản lý đặt món, thanh toán QR và theo dõi đơn hàng dễ dàng.
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            {introDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-3 text-sm">
          {[
            ["Đặt món trực tuyến", "Theo dõi sản phẩm và giỏ hàng"],
            ["Thanh toán QR", "Kiểm tra trạng thái thanh toán nhanh"],
            ["Vận hành cửa hàng", "Quản lý đơn hàng, doanh thu và khách hàng"],
          ].map(([title, description]) => (
            <div
              className="rounded-xl border bg-card/70 p-4 shadow-sm shadow-stone-950/5"
              key={title}
            >
              <div className="font-medium text-foreground">{title}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {description}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Card className="rounded-none border-0 bg-card shadow-none ring-0">
        <CardHeader className="space-y-5 p-4 pb-2 sm:p-8 sm:pb-3">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
              <ShoppingBag className="size-5" />
            </span>
            <span className="text-lg font-semibold">{systemName}</span>
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-semibold tracking-normal">
              Đăng nhập
            </CardTitle>
            <CardDescription>
              Truy cập hệ thống quản lý và đặt món của {systemName}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form className="space-y-5" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="identifier">
                Email hoặc số điện thoại
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete="username"
                  className="h-11 pl-9"
                  id="identifier"
                  onChange={(event) => setIdentifier(event.target.value)}
                  placeholder="admin@example.com hoặc 090..."
                  required
                  value={identifier}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="password">
                Mật khẩu
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoComplete="current-password"
                  className="h-11 pl-9 pr-12"
                  id="password"
                  minLength={6}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Nhập mật khẩu"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setShowPassword((value) => !value)}
                  type="button"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                className="text-sm font-medium text-primary hover:underline"
                href="/forgot-password"
              >
                Quên mật khẩu?
              </Link>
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

            <Button className="h-11 w-full" disabled={!canSubmit} type="submit">
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />
            Hoặc
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button
            className="h-11 w-full"
            disabled={isGoogleLoading}
            onClick={onGoogleLogin}
            type="button"
            variant="outline"
          >
            {isGoogleLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Globe className="size-4" />
            )}
            {isGoogleLoading ? "Đang đăng nhập..." : "Đăng nhập với Google"}
          </Button>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Chưa có tài khoản?{" "}
            <Link
              className="font-medium text-primary hover:underline"
              href="/register"
            >
              Đăng ký
            </Link>
          </p>

          {showDemoAccounts ? (
            <div className="mt-5 rounded-xl border bg-muted/40 p-4 text-xs text-muted-foreground">
              <div className="mb-2 flex items-center gap-2 font-medium text-foreground">
                <Smartphone className="size-4 text-primary" />
                Tài khoản demo
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                <div>
                  Admin:{" "}
                  <span className="font-medium text-foreground">
                    admin@example.com
                  </span>
                </div>
                <div>
                  Mật khẩu:{" "}
                  <span className="font-medium text-foreground">123456</span>
                </div>
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                <div>
                  Khách hàng:{" "}
                  <span className="font-medium text-foreground">
                    customer@example.com
                  </span>
                </div>
                <div>
                  Mật khẩu:{" "}
                  <span className="font-medium text-foreground">123456</span>
                </div>
              </div>
              <div className="grid gap-1 sm:grid-cols-2">
                <div>
                  Nhân viên:{" "}
                  <span className="font-medium text-foreground">
                    staff@example.com
                  </span>
                </div>
                <div>
                  Mật khẩu:{" "}
                  <span className="font-medium text-foreground">123456</span>
                </div>
              </div>
            </div>
          ) : null}

          <p className={cn("mt-5 text-center text-xs text-muted-foreground")}>
            Bằng việc đăng nhập, bạn tiếp tục sử dụng {systemName} theo quyền
            được cấp.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
