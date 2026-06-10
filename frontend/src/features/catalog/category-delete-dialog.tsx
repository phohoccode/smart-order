"use client";

import { Trash2 } from "lucide-react";
import { SubmitButton } from "@/components/shared/loading-button";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function CategoryDeleteDialog({
  action,
}: {
  action: () => Promise<void>;
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button size="sm" type="button" variant="outline" />}>
        <Trash2 className="size-4" />
        Xóa
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Xóa danh mục?</DialogTitle>
          <DialogDescription>
            Hành động này có thể ảnh hưởng đến sản phẩm thuộc danh mục này.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Hủy</DialogClose>
          <form action={action}>
            <SubmitButton loadingText="Đang xóa..." type="submit" variant="destructive">
              Xóa
            </SubmitButton>
          </form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
