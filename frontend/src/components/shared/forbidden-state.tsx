import Link from "next/link";
import { ShieldAlert } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export function ForbiddenState({
  backHref = "/staff/attendance",
  backText = "Về khu nhân viên",
  description = "Tài khoản hiện tại không thể sử dụng chức năng này.",
  title = "Không có quyền truy cập",
}: {
  backHref?: string;
  backText?: string;
  description?: string;
  title?: string;
}) {
  return (
    <div className="rounded-xl border bg-card p-4 text-center shadow-sm shadow-stone-950/5 sm:p-8">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <ShieldAlert className="size-6" />
      </div>
      <h1 className="mt-4 text-lg font-semibold">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      <Link className={buttonVariants({ className: "mt-5" })} href={backHref}>
        {backText}
      </Link>
    </div>
  );
}
