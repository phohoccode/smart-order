"use client";

import { Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/api-error";

export function CategoryDeleteDialog({
  action,
}: {
  action: () => Promise<ActionResult | void>;
}) {
  return (
    <ConfirmDeleteDialog
      action={action}
      description="Bạn có chắc chắn muốn xoá danh mục này không? Hành động này có thể ảnh hưởng đến sản phẩm thuộc danh mục này."
      loadingText="Đang xoá..."
      title="Xác nhận xoá"
      trigger={
        <Button size="sm" type="button" variant="outline">
          <Trash2 className="size-4" />
          Xoá
        </Button>
      }
    />
  );
}
