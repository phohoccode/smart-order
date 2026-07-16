"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-7" />
      </div>
      <h1 className="text-2xl font-semibold tracking-normal">
        Có lỗi xảy ra
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Hệ thống chưa thể tải nội dung này. Vui lòng thử lại hoặc quay lại sau
        ít phút.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button onClick={reset} type="button">
          <RotateCcw className="size-4" />
          Thử lại
        </Button>
        <Link className={buttonVariants({ variant: "outline" })} href="/">
          <Home className="size-4" />
          Quay về trang chủ
        </Link>
      </div>
    </main>
  );
}
