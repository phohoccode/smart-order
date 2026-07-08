import Link from "next/link";
import { SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent text-primary">
        <SearchX className="size-7" />
      </div>
      <h1 className="text-2xl font-semibold tracking-normal">
        Không tìm thấy trang
      </h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Nội dung có thể đã bị xoá, đổi địa chỉ hoặc bạn không có quyền truy
        cập.
      </p>
      <Link className={buttonVariants({ className: "mt-6" })} href="/">
        Về trang chủ
      </Link>
    </main>
  );
}
