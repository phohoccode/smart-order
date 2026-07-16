"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useMemo, useState } from "react";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  LockKeyhole,
  Mail,
  Phone,
  ShoppingBag,
  UserRound,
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
import { registerCustomer } from "@/features/auth/api";
import {
  isStrongPassword,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_POLICY_MESSAGE,
} from "@/lib/password-policy";
import { appToast } from "@/lib/toast";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function RegisterForm({
  systemName = "SmartOrder",
}: {
  systemName?: string;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const validationError = useMemo(() => {
    if (!name.trim()) return "Vui lòng nhập họ tên.";
    if (!isEmail(email.trim())) return "Email không đúng định dạng.";
    if (!phone.trim()) return "Vui lòng nhập số điện thoại.";
    if (!isStrongPassword(password)) return PASSWORD_POLICY_MESSAGE;
    if (confirmPassword !== password) {
      return "Mật khẩu xác nhận không khớp.";
    }
    return "";
  }, [confirmPassword, email, name, password, phone]);

  const canSubmit = !isSubmitting;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await registerCustomer({
        confirmPassword,
        email: email.trim(),
        name: name.trim(),
        password,
        phone: phone.trim(),
      });
      appToast.success("Đăng ký thành công. Vui lòng đăng nhập.");
      router.push("/login?registered=1");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Không thể đăng ký tài khoản.";
      setError(message);
      appToast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function onGoogleRegister() {
    setIsGoogleLoading(true);
    await signIn("google", { callbackUrl: "/auth/redirect" });
  }

  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl shadow-orange-950/10 lg:grid-cols-[1fr_520px]">
      <section className="relative hidden overflow-hidden bg-accent/70 p-8 lg:block">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
            <ShoppingBag className="size-5" />
          </span>
          {systemName}
        </div>
        <div className="mt-20 max-w-md space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-xs font-medium text-accent-foreground">
            <UserRound className="size-3.5" />
            Tài khoản khách hàng
          </div>
          <h1 className="text-3xl font-semibold tracking-normal text-foreground">
            Đăng ký để đặt món, lưu địa chỉ và theo dõi đơn hàng.
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Tài khoản tạo từ trang công khai luôn là khách hàng. Quyền quản trị
            và nhân viên chỉ được cấp trong hệ thống nội bộ.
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
              Đăng ký
            </CardTitle>
            <CardDescription>
              Tạo tài khoản khách hàng để đặt món nhanh hơn.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-4 sm:p-8 sm:pt-5">
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="name">
                Họ tên
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="h-11 pl-9"
                  id="name"
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nguyễn Văn A"
                  required
                  value={name}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="phone">
                  Số điện thoại
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    autoComplete="tel"
                    className="h-11 pl-9"
                    id="phone"
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="0900000000"
                    required
                    value={phone}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <PasswordInput
                id="password"
                label="Mật khẩu"
                onChange={setPassword}
                show={showPassword}
                toggleShow={() => setShowPassword((value) => !value)}
                value={password}
              />
              <PasswordInput
                id="confirmPassword"
                label="Nhập lại mật khẩu"
                onChange={setConfirmPassword}
                show={showConfirmPassword}
                toggleShow={() => setShowConfirmPassword((value) => !value)}
                value={confirmPassword}
              />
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
              {isSubmitting ? "Đang tạo tài khoản..." : "Đăng ký"}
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
            onClick={onGoogleRegister}
            type="button"
            variant="outline"
          >
            {isGoogleLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Globe className="size-4" />
            )}
            {isGoogleLoading ? "Đang đăng nhập..." : "Đăng ký với Google"}
          </Button>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            Đã có tài khoản?{" "}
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
