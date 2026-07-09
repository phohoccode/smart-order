"use client";

import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminRefreshButton() {
  const router = useRouter();

  return (
    <Button
      className="w-full md:w-auto"
      onClick={() => router.refresh()}
      type="button"
      variant="outline"
    >
      <RefreshCw className="size-4" />
      Làm mới
    </Button>
  );
}
