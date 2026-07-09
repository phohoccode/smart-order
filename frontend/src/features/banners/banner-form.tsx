import Link from "next/link";
import { CalendarDays, ImageIcon, Save, Settings2 } from "lucide-react";
import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminFormLayout,
  AdminFormMain,
  AdminGrid,
  AdminImageUpload,
  AdminSidebarCard,
} from "@/components/admin/layout";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/api-error";
import type { Banner } from "./types";

function toInputDateTime(value?: string | null) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 16);
}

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

export function BannerForm({
  action,
  banner,
}: {
  action: (formData: FormData) => Promise<ActionResult | void>;
  banner?: Banner;
}) {
  return (
    <ActionResultForm
      action={action}
      errorTitle="Không thể lưu banner"
      refreshOnSuccess={false}
    >
      <AdminFormLayout>
        <AdminFormMain>
          <AdminCard
            description="Nội dung chính, liên kết đích và mô tả hiển thị của banner."
            icon={ImageIcon}
            title="Thông tin banner"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="title">Tiêu đề</FieldLabel>
                <Input
                  defaultValue={banner?.title ?? ""}
                  id="title"
                  name="title"
                  required
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="linkUrl">Link đích</FieldLabel>
                <Input
                  defaultValue={banner?.linkUrl ?? ""}
                  id="linkUrl"
                  name="linkUrl"
                  placeholder="/products"
                />
              </AdminFieldGroup>
              <AdminFieldGroup className="md:col-span-2">
                <FieldLabel htmlFor="description">Mô tả</FieldLabel>
                <Textarea
                  defaultValue={banner?.description ?? ""}
                  id="description"
                  name="description"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>

          <AdminCard
            description="Thiết lập thời gian hiệu lực cho banner. Bỏ trống nếu banner luôn bật."
            icon={CalendarDays}
            title="Thời gian hiển thị"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="startsAt">Bắt đầu</FieldLabel>
                <Input
                  defaultValue={toInputDateTime(banner?.startsAt)}
                  id="startsAt"
                  name="startsAt"
                  type="datetime-local"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="endsAt">Kết thúc</FieldLabel>
                <Input
                  defaultValue={toInputDateTime(banner?.endsAt)}
                  id="endsAt"
                  name="endsAt"
                  type="datetime-local"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>
        </AdminFormMain>

        <AdminSidebarCard>
          <AdminCard
            description="Upload ảnh lên hệ thống lưu trữ hiện có, sau đó lưu URL vào Banner.imageUrl."
            title="Ảnh Banner"
          >
            <AdminImageUpload
              aspectClassName="aspect-[16/7]"
              initialImageUrl={banner?.imageUrl ?? ""}
              inputId="banner-image"
              title="Ảnh Banner"
            />
          </AdminCard>

          <AdminCard
            description="Trạng thái và thứ tự dùng để điều khiển banner ở trang chủ."
            icon={Settings2}
            title="Xuất bản"
          >
            <div className="space-y-5">
              <AdminFieldGroup>
                <FieldLabel htmlFor="sortOrder">Thứ tự</FieldLabel>
                <Input
                  defaultValue={banner?.sortOrder ?? 0}
                  id="sortOrder"
                  min="0"
                  name="sortOrder"
                  type="number"
                />
              </AdminFieldGroup>
              <label className="flex items-center gap-2 rounded-lg border bg-muted/30 p-3 text-sm font-medium">
                <Checkbox
                  defaultChecked={banner?.isActive ?? true}
                  name="isActive"
                />
                Đang bật
              </label>
            </div>
          </AdminCard>

          <AdminCard title="Hành động">
            <AdminActionBar className="xl:flex-col-reverse">
              <Link
                className={buttonVariants({
                  className: "w-full",
                  variant: "outline",
                })}
                href="/admin/banners"
              >
                Hủy
              </Link>
              <SubmitButton
                className="w-full"
                loadingText="Đang lưu..."
                type="submit"
              >
                <Save className="size-4" />
                Lưu banner
              </SubmitButton>
            </AdminActionBar>
          </AdminCard>
        </AdminSidebarCard>
      </AdminFormLayout>
    </ActionResultForm>
  );
}
