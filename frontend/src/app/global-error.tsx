"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import "./globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="vi">
      <body>
        <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-7" />
          </div>
          <h1 className="text-2xl font-semibold tracking-normal">
            Hệ thống đang gặp sự cố
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Nội dung chưa thể hiển thị. Vui lòng thử lại hoặc quay về trang
            chủ.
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
      </body>
    </html>
  );
}
