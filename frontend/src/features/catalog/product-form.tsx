import Link from 'next/link';
import { BadgeCheck, Boxes, CircleDollarSign, FileText, Info, Save, Settings2, Star } from 'lucide-react';

import { SubmitButton } from '@/components/shared/loading-button';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { buttonVariants } from '@/components/ui/button';
import { getLabel, productStatusLabel } from '@/constants/labels';
import { ProductImageUpload } from './product-image-upload';
import type { Category, Product } from './types';
import type { ActionResult } from '@/lib/api-error';

const productStatuses = ['ACTIVE', 'INACTIVE', 'OUT_OF_STOCK'] as const;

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

export function ProductForm({
  categories,
  product,
  action,
}: {
  categories: Category[];
  product?: Product;
  action: (formData: FormData) => Promise<ActionResult | void>;
}) {
  const imageUrl = product?.images[0]?.imageUrl ?? '';
  const isEditing = Boolean(product);

  return (
    <ActionResultForm
      action={action}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]"
      errorTitle="Không thể lưu sản phẩm"
      refreshOnSuccess={false}
    >
      <div className="grid gap-6">
        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Info className="size-5" />
              </div>
              <div>
                <CardTitle>Thông tin cơ bản</CardTitle>
                <CardDescription>Tên, đường dẫn, danh mục và trạng thái hiển thị.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <FieldLabel htmlFor="name">Tên sản phẩm</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ví dụ: Cơm gà xối mỡ"
                  required
                  defaultValue={product?.name ?? ''}
                />
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="slug">Đường dẫn / Slug</FieldLabel>
                <Input
                  id="slug"
                  name="slug"
                  placeholder="Tự tạo nếu để trống"
                  defaultValue={product?.slug ?? ''}
                />
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="categoryId">Danh mục</FieldLabel>
                <select
                  className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
                  defaultValue={product?.categoryId ?? categories[0]?.id ?? ''}
                  id="categoryId"
                  name="categoryId"
                  required
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="status">Trạng thái</FieldLabel>
                <select
                  className="h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
                  defaultValue={product?.status ?? 'ACTIVE'}
                  id="status"
                  name="status"
                >
                  {productStatuses.map((status) => (
                    <option key={status} value={status}>
                      {getLabel(productStatusLabel, status)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <CircleDollarSign className="size-5" />
              </div>
              <div>
                <CardTitle>Giá & tồn kho</CardTitle>
                <CardDescription>Thiết lập giá bán và số lượng tồn kho.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <FieldLabel htmlFor="price">Giá</FieldLabel>
                <Input
                  id="price"
                  min="0"
                  name="price"
                  placeholder="Ví dụ: 35000"
                  required
                  step="1000"
                  type="number"
                  defaultValue={product?.price ?? '0'}
                />
              </div>
              <div className="space-y-2">
                <FieldLabel htmlFor="stock">Tồn kho</FieldLabel>
                <Input
                  id="stock"
                  min="0"
                  name="stock"
                  placeholder="Ví dụ: 50"
                  required
                  type="number"
                  defaultValue={product?.stock ?? 0}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <FileText className="size-5" />
              </div>
              <div>
                <CardTitle>Mô tả sản phẩm</CardTitle>
                <CardDescription>Thông tin mô tả giúp khách hàng hiểu rõ món ăn.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <FieldLabel htmlFor="description">Mô tả sản phẩm</FieldLabel>
              <Textarea
                className="min-h-36"
                id="description"
                name="description"
                placeholder="Nhập mô tả ngắn gọn về nguyên liệu, khẩu vị hoặc ghi chú phục vụ."
                defaultValue={product?.description ?? ''}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <aside className="grid h-fit gap-6 xl:sticky xl:top-24">
        <Card>
          <CardHeader className="border-b">
            <CardTitle>Hình ảnh sản phẩm</CardTitle>
            <CardDescription>Ảnh nên rõ món ăn, định dạng JPG, PNG hoặc WEBP.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProductImageUpload initialImageUrl={imageUrl} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Settings2 className="size-5" />
              </div>
              <div>
                <CardTitle>Tuỳ chọn hiển thị</CardTitle>
                <CardDescription>Đánh dấu sản phẩm nổi bật nếu cần ưu tiên hiển thị.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
              <Checkbox name="isFeatured" defaultChecked={product?.isFeatured ?? false} />
              <span>
                <span className="flex items-center gap-2 font-medium">
                  <Star className="size-4 text-primary" />
                  Sản phẩm nổi bật
                </span>
                <span className="mt-1 block text-muted-foreground">
                  Hiển thị sản phẩm ở các khu vực ưu tiên nếu hệ thống hỗ trợ.
                </span>
              </span>
            </label>
            <div className="rounded-lg border bg-muted/30 p-3 text-sm text-muted-foreground">
              <div className="mb-1 flex items-center gap-2 font-medium text-foreground">
                <BadgeCheck className="size-4 text-primary" />
                Trạng thái lưu
              </div>
              Kiểm tra danh mục, giá và tồn kho trước khi lưu sản phẩm.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <Boxes className="size-5 text-primary" />
              <CardTitle>Hành động</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end xl:flex-col-reverse">
              <Link className={buttonVariants({ className: 'w-full', variant: 'outline' })} href="/admin/products">
                Huỷ
              </Link>
              <SubmitButton className="w-full" loadingText="Đang lưu..." type="submit">
                <Save className="size-4" />
                {isEditing ? 'Lưu sản phẩm' : 'Lưu sản phẩm'}
              </SubmitButton>
            </div>
          </CardContent>
        </Card>
      </aside>
    </ActionResultForm>
  );
}
