"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { SubmitButton } from "@/components/shared/loading-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/api-error";
import { appToast } from "@/lib/toast";

import type { Customer } from "./types";

export function CustomerProfileActionForm({
  customer,
  action,
  submitLabel = "Lưu hồ sơ",
}: {
  customer: Customer;
  action: (
    prevState: ActionResult | null,
    formData: FormData,
  ) => Promise<ActionResult>;
  submitLabel?: string;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(action, null);

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      appToast.success(state.message || "Cập nhật hồ sơ thành công.");
      router.refresh();
      return;
    }

    appToast.error("Không thể cập nhật hồ sơ", state.error);
  }, [router, state]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thông tin hồ sơ</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">
              Tên
            </label>
            <Input
              defaultValue={customer.name}
              id="name"
              name="name"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              Email
            </label>
            <Input
              defaultValue={customer.email ?? ""}
              id="email"
              name="email"
              type="email"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="phone">
              Số điện thoại
            </label>
            <Input
              defaultValue={customer.phone ?? ""}
              id="phone"
              name="phone"
            />
          </div>
          <div className="space-y-2 lg:col-span-3">
            <label className="text-sm font-medium" htmlFor="note">
              Ghi chú
            </label>
            <Textarea
              defaultValue={customer.customerProfile?.note ?? ""}
              id="note"
              name="note"
            />
          </div>
          <div className="flex justify-end lg:col-span-3">
            <SubmitButton loadingText="Đang lưu..." type="submit">
              {submitLabel}
            </SubmitButton>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
