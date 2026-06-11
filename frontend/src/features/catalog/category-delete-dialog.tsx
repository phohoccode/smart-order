"use client";

import { Trash2 } from "lucide-react";

import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { Button } from "@/components/ui/button";

export function CategoryDeleteDialog({
  action,
}: {
  action: () => Promise<void>;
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
