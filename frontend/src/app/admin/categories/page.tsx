import type { ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle,
  FileText,
  Folder,
  FolderOpen,
  Folders,
  Plus,
  Save,
} from "lucide-react";
import { AdminCategoryFilterForm } from "@/components/admin/admin-filter-forms";
import { AdminMainScrollGuard } from "@/components/admin/admin-main-scroll-guard";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { SubmitButton } from "@/components/shared/loading-button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CategoryDeleteDialog } from "@/features/catalog/category-delete-dialog";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/features/catalog/actions";
import { getPaginatedCategories } from "@/features/catalog/api";
import type { Category, PaginatedCategory } from "@/features/catalog/types";

function FieldLabel({
  children,
  htmlFor,
  icon: Icon,
}: {
  children: ReactNode;
  htmlFor?: string;
  icon?: typeof Folder;
}) {
  return (
    <label
      className="flex items-center gap-2 text-sm font-medium text-foreground"
      htmlFor={htmlFor}
    >
      {Icon ? <Icon className="size-4 text-muted-foreground" /> : null}
      {children}
    </label>
  );
}

function CategoryCreateForm() {
  return (
    <Card className="xl:sticky xl:top-24 xl:h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
            <Plus className="size-4" />
          </span>
          Danh mục mới
        </CardTitle>
        <CardDescription>
          Tạo nhóm sản phẩm để phân loại thực đơn.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ActionResultForm
          action={createCategoryAction}
          className="space-y-5"
          errorTitle="Không thể tạo danh mục"
        >
          <div className="space-y-2">
            <FieldLabel htmlFor="new-category-name" icon={Folder}>
              Tên danh mục
            </FieldLabel>
            <Input
              id="new-category-name"
              name="name"
              placeholder="Nhập tên danh mục"
              required
            />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="new-category-slug" icon={FileText}>
              Slug
            </FieldLabel>
            <Input
              id="new-category-slug"
              name="slug"
              placeholder="Tự động tạo nếu để trống"
            />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor="new-category-description" icon={FileText}>
              Mô tả
            </FieldLabel>
            <Textarea
              className="min-h-24"
              id="new-category-description"
              name="description"
              placeholder="Nhập mô tả ngắn"
            />
          </div>

          <label className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
            <Checkbox className="mt-0.5" name="isActive" defaultChecked />
            <span className="space-y-1">
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle className="size-4 text-primary" />
                Trạng thái hoạt động
              </span>
              <span className="block text-xs text-muted-foreground">
                Danh mục sẽ được hiển thị cho khách hàng khi đang hoạt động.
              </span>
            </span>
          </label>

          <SubmitButton
            className="w-full"
            loadingText="Đang tạo..."
            type="submit"
          >
            <Plus className="size-4" />
            Tạo danh mục
          </SubmitButton>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}

function CategoryEditCard({ category }: { category: Category }) {
  const nameId = `category-name-${category.id}`;
  const slugId = `category-slug-${category.id}`;
  const descriptionId = `category-description-${category.id}`;
  const activeId = `category-active-${category.id}`;

  return (
    <Card size="sm">
      <CardContent className="space-y-4 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-base font-semibold">
                {category.name}
              </h3>
              <StatusBadge tone={category.isActive ? "success" : "neutral"}>
                {category.isActive ? "Đang hoạt động" : "Tạm ẩn"}
              </StatusBadge>
            </div>
            <p className="text-xs text-muted-foreground">
              Slug: {category.slug || "chưa có slug"}
            </p>
          </div>
        </div>

        <ActionResultForm
          action={updateCategoryAction.bind(null, category.id)}
          className="space-y-4"
          errorTitle="Không thể cập nhật danh mục"
        >
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_220px] lg:items-end">
            <div className="space-y-2">
              <FieldLabel htmlFor={nameId} icon={Folder}>
                Tên danh mục
              </FieldLabel>
              <Input
                defaultValue={category.name}
                id={nameId}
                name="name"
                placeholder="Nhập tên danh mục"
                required
              />
            </div>

            <div className="space-y-2">
              <FieldLabel htmlFor={slugId} icon={FileText}>
                Slug
              </FieldLabel>
              <Input
                defaultValue={category.slug}
                id={slugId}
                name="slug"
                placeholder="Tự động tạo nếu để trống"
              />
            </div>

            <label
              className="flex h-11 items-center gap-3 rounded-lg border bg-muted/30 px-3 text-sm"
              htmlFor={activeId}
            >
              <Checkbox
                defaultChecked={category.isActive}
                id={activeId}
                name="isActive"
              />
              <span className="font-medium">Hoạt động</span>
            </label>
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor={descriptionId} icon={FileText}>
              Mô tả
            </FieldLabel>
            <Textarea
              className="min-h-24"
              defaultValue={category.description ?? ""}
              id={descriptionId}
              name="description"
              placeholder="Nhập mô tả ngắn"
            />
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <CategoryDeleteDialog
              action={deleteCategoryAction.bind(null, category.id)}
            />
            <SubmitButton loadingText="Đang lưu..." type="submit">
              <Save className="size-4" />
              Lưu thay đổi
            </SubmitButton>
          </div>
        </ActionResultForm>
      </CardContent>
    </Card>
  );
}

function CategoryList({
  categories,
  initialIsActive,
  initialSearch,
}: {
  categories: PaginatedCategory;
  initialIsActive: string;
  initialSearch: string;
}) {
  const items = categories.items;
  const meta = categories.meta;

  return (
    <section className="space-y-4">
      <Card>
        <CardHeader className="sm:grid-cols-[1fr_auto]">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Folders className="size-5 text-primary" />
              Danh sách danh mục
            </CardTitle>
            <CardDescription>
              Cập nhật tên, slug, mô tả và trạng thái danh mục.
            </CardDescription>
          </div>
          <div className="inline-flex h-9 items-center rounded-full border bg-muted/40 px-3 text-sm font-medium text-muted-foreground">
            {meta.total} danh mục
          </div>
        </CardHeader>
        <CardContent>
          <AdminCategoryFilterForm
            initialIsActive={initialIsActive}
            initialSearch={initialSearch}
          />
        </CardContent>
      </Card>

      {items.length ? (
        <div className="space-y-3">
          {items.map((category) => (
            <CategoryEditCard category={category} key={category.id} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
              <FolderOpen className="size-6" />
            </div>
            <div className="space-y-1">
              <div className="font-semibold">Chưa có danh mục</div>
              <p className="max-w-md text-sm text-muted-foreground">
                Tạo danh mục mới hoặc thử thay đổi điều kiện tìm kiếm.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <AdminPagination
        itemLabel="danh mục"
        limit={meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={meta.page}
        total={meta.total}
        totalPages={meta.totalPages}
      />
    </section>
  );
}

function CategoryErrorState() {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-6">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <div className="space-y-1">
          <div className="font-semibold">Không thể tải danh mục</div>
          <p className="text-sm text-muted-foreground">
            Vui lòng kiểm tra kết nối API hoặc thử tải lại trang.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default async function CategoryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  let categories: PaginatedCategory = {
    items: [],
    meta: {
      limit: Number(params.limit ?? 10) || 10,
      page: Number(params.page ?? 1) || 1,
      total: 0,
      totalPages: 0,
    },
  };
  let hasError = false;

  try {
    categories = await getPaginatedCategories(params);
  } catch {
    hasError = true;
  }

  return (
    <div className="space-y-6">
      <AdminMainScrollGuard />
      <PageHeader
        description="Quản lý các danh mục sản phẩm trong thực đơn."
        icon={Folders}
        title="Danh mục"
      />

      {hasError ? (
        <CategoryErrorState />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <CategoryCreateForm />
          <CategoryList
            categories={categories}
            initialIsActive={params.isActive ?? ""}
            initialSearch={params.search ?? ""}
          />
        </div>
      )}
    </div>
  );
}
