"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  ShoppingBag,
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
import { resetPassword } from "@/features/auth/api";
import {
  isStrongPassword,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_POLICY_MESSAGE,
} from "@/lib/password-policy";
import { appToast } from "@/lib/toast";

export function ResetPasswordForm({
  systemName = "SmartOrder",
  token,
}: {
  systemName?: string;
  token?: string;
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationError = useMemo(() => {
    if (!token) return "Liên kết đặt lại mật khẩu không hợp lệ.";
    if (!isStrongPassword(password)) return PASSWORD_POLICY_MESSAGE;
    if (password !== confirmPassword) {
      return "Mật khẩu xác nhận không khớp.";
    }
    return "";
  }, [confirmPassword, password, token]);
  const canSubmit = !isSubmitting && !validationError;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit || !token) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await resetPassword({ confirmPassword, password, token });
      appToast.success("Mật khẩu đã được đặt lại. Vui lòng đăng nhập.");
      router.push("/login?reset=1");
    } catch (err) {
      const text =
        err instanceof Error ? err.message : "Không thể đặt lại mật khẩu.";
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
            Đặt mật khẩu mới.
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Liên kết chỉ dùng một lần và hết hạn sau 15 phút. Sau khi đổi mật
            khẩu, hãy đăng nhập lại bằng mật khẩu mới.
          </p>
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
              Đặt lại mật khẩu
            </CardTitle>
            <CardDescription>Nhập mật khẩu mới cho tài khoản.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form className="space-y-5" onSubmit={onSubmit}>
            <PasswordInput
              id="password"
              label="Mật khẩu mới"
              onChange={setPassword}
              show={showPassword}
              toggleShow={() => setShowPassword((value) => !value)}
              value={password}
            />
            <PasswordInput
              id="confirmPassword"
              label="Nhập lại mật khẩu mới"
              onChange={setConfirmPassword}
              show={showConfirmPassword}
              toggleShow={() => setShowConfirmPassword((value) => !value)}
              value={confirmPassword}
            />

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
              {isSubmitting ? "Đang lưu..." : "Đặt lại mật khẩu"}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Đã nhớ mật khẩu?{" "}
            <Link className="font-medium text-primary hover:underline" href="/login">
              Đăng nhập
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function PasswordInput({
  id,
  label,
  onChange,
  show,
  toggleShow,
  value,
}: {
  id: string;
  label: string;
  onChange: (value: string) => void;
  show: boolean;
  toggleShow: () => void;
  value: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          autoComplete="new-password"
          className="h-11 pl-9 pr-12"
          id={id}
          maxLength={PASSWORD_MAX_LENGTH}
          minLength={PASSWORD_MIN_LENGTH}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Tối thiểu 8 ký tự"
          required
          type={show ? "text" : "password"}
          value={value}
        />
        <button
          aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          onClick={toggleShow}
          type="button"
        >
          {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </div>
    </div>
  );
}
