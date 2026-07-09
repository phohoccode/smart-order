import Link from 'next/link';
import {
  BadgeCheck,
  Boxes,
  CircleDollarSign,
  FileText,
  Info,
  Save,
  Settings2,
  Star,
} from 'lucide-react';

import {
  AdminActionBar,
  AdminCard,
  AdminFieldGroup,
  AdminFormLayout,
  AdminFormMain,
  AdminGrid,
  AdminImageUpload,
  AdminSidebarCard,
} from '@/components/admin/layout';
import { ActionResultForm } from '@/components/shared/action-result-form';
import { SubmitButton } from '@/components/shared/loading-button';
import { buttonVariants } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { getLabel, productStatusLabel } from '@/constants/labels';
import type { ActionResult } from '@/lib/api-error';
import type { Category, Product } from './types';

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
      errorTitle="Không thể lưu sản phẩm"
      refreshOnSuccess={false}
    >
      <AdminFormLayout>
        <AdminFormMain>
          <AdminCard
            description="Tên, đường dẫn, danh mục và trạng thái hiển thị."
            icon={Info}
            title="Thông tin cơ bản"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="name">Tên sản phẩm</FieldLabel>
                <Input
                  defaultValue={product?.name ?? ''}
                  id="name"
                  name="name"
                  placeholder="Ví dụ: Cơm gà xối mỡ"
                  required
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="slug">Đường dẫn / Slug</FieldLabel>
                <Input
                  defaultValue={product?.slug ?? ''}
                  id="slug"
                  name="slug"
                  placeholder="Tự tạo nếu để trống"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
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
              </AdminFieldGroup>
              <AdminFieldGroup>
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
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>

          <AdminCard
            description="Thiết lập giá bán và số lượng tồn kho."
            icon={CircleDollarSign}
            title="Giá & tồn kho"
          >
            <AdminGrid>
              <AdminFieldGroup>
                <FieldLabel htmlFor="price">Giá</FieldLabel>
                <Input
                  defaultValue={product?.price ?? '0'}
                  id="price"
                  min="0"
                  name="price"
                  placeholder="Ví dụ: 35000"
                  required
                  step="1000"
                  type="number"
                />
              </AdminFieldGroup>
              <AdminFieldGroup>
                <FieldLabel htmlFor="stock">Tồn kho</FieldLabel>
                <Input
                  defaultValue={product?.stock ?? 0}
                  id="stock"
                  min="0"
                  name="stock"
                  placeholder="Ví dụ: 50"
                  required
                  type="number"
                />
              </AdminFieldGroup>
            </AdminGrid>
          </AdminCard>

          <AdminCard
            description="Thông tin mô tả giúp khách hàng hiểu rõ món ăn."
            icon={FileText}
            title="Mô tả sản phẩm"
          >
            <AdminFieldGroup>
              <FieldLabel htmlFor="description">Mô tả sản phẩm</FieldLabel>
              <Textarea
                className="min-h-36"
                defaultValue={product?.description ?? ''}
                id="description"
                name="description"
                placeholder="Nhập mô tả ngắn gọn về nguyên liệu, khẩu vị hoặc ghi chú phục vụ."
              />
            </AdminFieldGroup>
          </AdminCard>
        </AdminFormMain>

        <AdminSidebarCard>
          <AdminCard
            description="Ảnh nên rõ món ăn, định dạng JPG, PNG hoặc WEBP."
            title="Hình ảnh sản phẩm"
          >
            <AdminImageUpload
              allowRemove
              initialImageUrl={imageUrl}
              title="Ảnh sản phẩm"
            />
          </AdminCard>

          <AdminCard
            description="Đánh dấu sản phẩm nổi bật nếu cần ưu tiên hiển thị."
            icon={Settings2}
            title="Tùy chọn hiển thị"
          >
            <div className="space-y-4">
              <label className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
                <Checkbox
                  defaultChecked={product?.isFeatured ?? false}
                  name="isFeatured"
                />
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
            </div>
          </AdminCard>

          <AdminCard icon={Boxes} title="Hành động">
            <AdminActionBar className="xl:flex-col-reverse">
              <Link
                className={buttonVariants({
                  className: 'w-full',
                  variant: 'outline',
                })}
                href="/admin/products"
              >
                Hủy
              </Link>
              <SubmitButton
                className="w-full"
                loadingText="Đang lưu..."
                type="submit"
              >
                <Save className="size-4" />
                {isEditing ? 'Lưu sản phẩm' : 'Lưu sản phẩm'}
              </SubmitButton>
            </AdminActionBar>
          </AdminCard>
        </AdminSidebarCard>
      </AdminFormLayout>
    </ActionResultForm>
  );
}
