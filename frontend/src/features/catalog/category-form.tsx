import Link from "next/link";
import { CheckCircle, FileText, Folder, Save, Settings2 } from "lucide-react";
import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminFormLayout,
  AdminFormMain,
  AdminGrid,
  AdminSidebarCard,
} from "@/components/admin/layout";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/api-error";
import type { Category } from "./types";

function FieldLabel({
  children,
  htmlFor,
}: {
  children: string;
  htmlFor: string;
}) {
  return (
    <label className="text-sm font-medium" htmlFor={htmlFor}>
      {children}
    </label>
  );
}

export function CategoryForm({
  action,
  category,
}: {
  action: (formData: FormData) => Promise<ActionResult | void>;
  category?: Category;
}) {
  return (
    <ActionResultForm
      action={action}
      errorTitle="Không thể lưu danh mục"
      refreshOnSuccess={false}
    >
      <AdminFormLayout>
        <AdminFormMain>
          <AdminCard
            description="Tên, slug và mô tả dùng để phân loại sản phẩm trong thực đơn."
            icon={Folder}
            title="Thông tin danh mục"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="name">Tên danh mục</FieldLabel>
                <Input
                  defaultValue={category?.name ?? ""}
                  id="name"
                  name="name"
                  placeholder="Nhập tên danh mục"
                  required
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="slug">Slug</FieldLabel>
                <Input
                  defaultValue={category?.slug ?? ""}
                  id="slug"
                  name="slug"
                  placeholder="Tự động tạo nếu để trống"
                />
              </AdminFieldGroup>
              <AdminFieldGroup className="md:col-span-2">
                <FieldLabel htmlFor="description">Mô tả</FieldLabel>
                <Textarea
                  className="min-h-28"
                  defaultValue={category?.description ?? ""}
                  id="description"
                  name="description"
                  placeholder="Nhập mô tả ngắn"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>
        </AdminFormMain>

        <AdminSidebarCard>
          <AdminCard
            description="Danh mục đang hoạt động sẽ hiển thị cho khách hàng."
            icon={Settings2}
            title="Xuất bản"
          >
            <label className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
              <Checkbox
                className="mt-0.5"
                defaultChecked={category?.isActive ?? true}
                name="isActive"
              />
              <span className="space-y-1">
                <span className="flex items-center gap-2 font-medium">
                  <CheckCircle className="size-4 text-primary" />
                  Hoạt động
                </span>
                <span className="block text-xs text-muted-foreground">
                  Tắt trạng thái này nếu muốn tạm ẩn danh mục khỏi storefront.
                </span>
              </span>
            </label>
          </AdminCard>

          <AdminCard icon={FileText} title="Hành động">
            <AdminActionBar className="xl:flex-col-reverse">
              <Link
                className={buttonVariants({
                  className: "w-full",
                  variant: "outline",
                })}
                href="/admin/categories"
              >
                Hủy
              </Link>
              <SubmitButton
                className="w-full"
                loadingText="Đang lưu..."
                type="submit"
              >
                <Save className="size-4" />
                Lưu danh mục
              </SubmitButton>
            </AdminActionBar>
          </AdminCard>
        </AdminSidebarCard>
      </AdminFormLayout>
    </ActionResultForm>
  );
}
