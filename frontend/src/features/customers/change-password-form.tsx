"use client";

import { FormEvent, useMemo, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { Eye, EyeOff, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { changePassword } from "@/features/auth/api";
import { cn } from "@/lib/utils";
import { appToast } from "@/lib/toast";

type PasswordField = "currentPassword" | "newPassword" | "confirmPassword";

const PASSWORD_RULES = [
  {
    label: "Ít nhất 8 ký tự",
    test: (value: string) => value.length >= 8,
  },
  {
    label: "Có chữ hoa",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "Có chữ thường",
    test: (value: string) => /[a-z]/.test(value),
  },
  {
    label: "Có số",
    test: (value: string) => /\d/.test(value),
  },
  {
    label: "Có ký tự đặc biệt",
    test: (value: string) => /[^A-Za-z\d]/.test(value),
  },
];

export function ChangePasswordForm() {
  const { data: session, status } = useSession();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [visibleFields, setVisibleFields] = useState<Record<PasswordField, boolean>>({
    confirmPassword: false,
    currentPassword: false,
    newPassword: false,
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passedRules = useMemo(
    () => PASSWORD_RULES.filter((rule) => rule.test(newPassword)).length,
    [newPassword],
  );
  const passwordStrength = getPasswordStrength(passedRules);
  const validationError = useMemo(() => {
    if (!currentPassword) return "Nhập mật khẩu hiện tại.";
    if (passedRules < PASSWORD_RULES.length) return "Mật khẩu mới chưa đủ mạnh.";
    if (newPassword === currentPassword) {
      return "Mật khẩu mới không được trùng mật khẩu hiện tại.";
    }
    if (newPassword !== confirmPassword) {
      return "Mật khẩu xác nhận không khớp.";
    }
    if (status !== "authenticated" || !session?.accessToken) {
      return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
    }
    return "";
  }, [
    confirmPassword,
    currentPassword,
    newPassword,
    passedRules,
    session?.accessToken,
    status,
  ]);
  const canSubmit = !isSubmitting && !validationError;

  function toggleVisible(field: PasswordField) {
    setVisibleFields((value) => ({ ...value, [field]: !value[field] }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!canSubmit || !session?.accessToken) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword(
        {
          confirmPassword,
          currentPassword,
          newPassword,
        },
        session.accessToken,
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      appToast.success(
        "Đổi mật khẩu thành công.",
        "Vui lòng đăng nhập lại.",
      );
      await new Promise((resolve) => window.setTimeout(resolve, 1200));
      await signOut({ callbackUrl: "/login?changedPassword=1" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Không thể đổi mật khẩu.";
      setError(message);
      appToast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <CardTitle className="text-base">Bảo mật</CardTitle>
            <CardDescription>
              Đổi mật khẩu tài khoản và đăng nhập lại để bảo vệ phiên sử dụng.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={onSubmit}>
          <div className="grid gap-5 lg:grid-cols-3">
            <PasswordInput
              autoComplete="current-password"
              id="currentPassword"
              label="Mật khẩu hiện tại"
              onChange={setCurrentPassword}
              show={visibleFields.currentPassword}
              toggleShow={() => toggleVisible("currentPassword")}
              value={currentPassword}
            />
            <PasswordInput
              autoComplete="new-password"
              id="newPassword"
              label="Mật khẩu mới"
              onChange={setNewPassword}
              show={visibleFields.newPassword}
              toggleShow={() => toggleVisible("newPassword")}
              value={newPassword}
            />
            <PasswordInput
              autoComplete="new-password"
              id="confirmPassword"
              label="Xác nhận mật khẩu mới"
              onChange={setConfirmPassword}
              show={visibleFields.confirmPassword}
              toggleShow={() => toggleVisible("confirmPassword")}
              value={confirmPassword}
            />
          </div>

          <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-medium">Độ mạnh mật khẩu</span>
              <span className={cn("font-medium", passwordStrength.textClass)}>
                {passwordStrength.label}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  passwordStrength.barClass,
                )}
                style={{
                  width: `${Math.max((passedRules / PASSWORD_RULES.length) * 100, newPassword ? 20 : 0)}%`,
                }}
              />
            </div>
            <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-5">
              {PASSWORD_RULES.map((rule) => {
                const passed = rule.test(newPassword);

                return (
                  <div
                    className={cn(
                      "flex items-center gap-2",
                      passed && "text-emerald-600",
                    )}
                    key={rule.label}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full bg-muted-foreground/40",
                        passed && "bg-emerald-500",
                      )}
                    />
                    {rule.label}
                  </div>
                );
              })}
            </div>
          </div>

          {error ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <div className="flex justify-end">
            <Button
              className="w-full sm:w-auto"
              disabled={!canSubmit}
              type="submit"
            >
              {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
              {isSubmitting ? "Đang đổi..." : "Đổi mật khẩu"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function PasswordInput({
  autoComplete,
  id,
  label,
  onChange,
  show,
  toggleShow,
  value,
}: {
  autoComplete: string;
  id: PasswordField;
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
          autoComplete={autoComplete}
          className="pl-9 pr-12"
          id={id}
          maxLength={72}
          onChange={(event) => onChange(event.target.value)}
          required
          type={show ? "text" : "password"}
          value={value}
        />
        <button
          aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
          className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/20"
          onClick={toggleShow}
          type="button"
        >
          {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </div>
    </div>
  );
}

function getPasswordStrength(score: number) {
  if (score >= 5) {
    return {
      barClass: "bg-emerald-500",
      label: "Mạnh",
      textClass: "text-emerald-600",
    };
  }

  if (score >= 3) {
    return {
      barClass: "bg-amber-500",
      label: "Trung bình",
      textClass: "text-amber-600",
    };
  }

  if (score > 0) {
    return {
      barClass: "bg-destructive",
      label: "Yếu",
      textClass: "text-destructive",
    };
  }

  return {
    barClass: "bg-muted",
    label: "Chưa nhập",
    textClass: "text-muted-foreground",
  };
}
