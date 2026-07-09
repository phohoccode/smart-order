import Link from "next/link";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ProductImageUpload } from "@/features/catalog/product-image-upload";
import type { ActionResult } from "@/lib/api-error";
import type { Banner } from "./types";

function toInputDateTime(value?: string | null) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 16);
}

export function BannerForm({
  action,
  banner,
}: {
  action: (formData: FormData) => Promise<ActionResult | void>;
  banner?: Banner;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thông tin banner</CardTitle>
      </CardHeader>
      <CardContent>
        <ActionResultForm
          action={action}
          className="grid gap-5 lg:grid-cols-2"
          errorTitle="Không thể lưu banner"
          refreshOnSuccess={false}
        >
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="title">
              Tiêu đề
            </label>
            <Input
              defaultValue={banner?.title ?? ""}
              id="title"
              name="title"
              required
            />
          </div>
          <div className="space-y-3 lg:col-span-2">
            <div className="text-sm font-medium">Ảnh Banner</div>
            <ProductImageUpload
              allowRemove
              aspectClassName="aspect-[16/7]"
              chooseLabel="Chọn ảnh"
              emptyDescription="PNG JPG WEBP"
              emptyTitle="Chưa có ảnh banner"
              enableDropzone
              helpText="PNG, JPG hoặc WEBP. Tối đa 5MB."
              initialImageUrl={banner?.imageUrl ?? ""}
              inputId="banner-image"
              invalidTypeMessage="Chỉ hỗ trợ JPG, PNG hoặc WEBP."
              maxSizeMessage="Ảnh tối đa 5MB."
              previewAlt="Xem trước banner"
              replaceLabel="Thay ảnh"
              title="Ảnh Banner"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="linkUrl">
              Link đích
            </label>
            <Input
              defaultValue={banner?.linkUrl ?? ""}
              id="linkUrl"
              name="linkUrl"
              placeholder="/products"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="sortOrder">
              Thứ tự
            </label>
            <Input
              defaultValue={banner?.sortOrder ?? 0}
              id="sortOrder"
              min="0"
              name="sortOrder"
              type="number"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="startsAt">
              Bắt đầu
            </label>
            <Input
              defaultValue={toInputDateTime(banner?.startsAt)}
              id="startsAt"
              name="startsAt"
              type="datetime-local"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="endsAt">
              Kết thúc
            </label>
            <Input
              defaultValue={toInputDateTime(banner?.endsAt)}
              id="endsAt"
              name="endsAt"
              type="datetime-local"
            />
          </div>
          <div className="space-y-2 lg:col-span-2">
            <label className="text-sm font-medium" htmlFor="description">
              Mô tả
            </label>
            <Textarea
              defaultValue={banner?.description ?? ""}
              id="description"
              name="description"
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <Checkbox
              defaultChecked={banner?.isActive ?? true}
              name="isActive"
            />
            Đang bật
          </label>
          <div className="flex items-center justify-end gap-2 lg:col-span-2">
            <Link
              className={buttonVariants({ variant: "outline" })}
              href="/admin/banners"
            >
              Hủy
            </Link>
            <SubmitButton loadingText="Đang lưu..." type="submit">
              Lưu banner
            </SubmitButton>
          </div>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}
