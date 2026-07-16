import Link from "next/link";
import { AlertCircle, Edit, Folders, Plus } from "lucide-react";
import { AdminMainScrollGuard } from "@/components/admin/admin-main-scroll-guard";
import { AdminPagination } from "@/components/admin/admin-pagination";
import {
  AdminCard,
  AdminPage,
  AdminPageHeader,
  AdminTable,
} from "@/components/admin/layout";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { CategoryDeleteDialog } from "@/features/catalog/category-delete-dialog";
import { deleteCategoryAction } from "@/features/catalog/actions";
import { getPaginatedCategories } from "@/features/catalog/api";
import { CategoryToolbar } from "@/features/catalog/category-toolbar";
import type { PaginatedCategory } from "@/features/catalog/types";

function CategoryErrorState() {
  return (
    <AdminCard>
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <div className="space-y-1">
          <div className="font-semibold">Không thể tải danh mục</div>
          <p className="text-sm text-muted-foreground">
            Vui lòng kiểm tra kết nối API hoặc thử tải lại trang.
          </p>
        </div>
      </div>
    </AdminCard>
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
    <AdminPage>
      <AdminMainScrollGuard />
      <AdminPageHeader
        actions={
          <Link className={buttonVariants()} href="/admin/categories/new">
            <Plus className="size-4" />
            Tạo danh mục
          </Link>
        }
        description="Quản lý các danh mục sản phẩm trong thực đơn."
        icon={Folders}
        title="Danh mục"
      />

      {hasError ? (
        <CategoryErrorState />
      ) : (
        <>
          <CategoryToolbar
            initialIsActive={params.isActive ?? ""}
            initialSearch={params.search ?? ""}
          />

          <AdminTable>
            <thead className="bg-muted/60 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Tên</th>
                <th className="px-4 py-3 font-medium">Slug</th>
                <th className="px-4 py-3 font-medium">Trạng thái</th>
                <th className="px-4 py-3 font-medium">Ngày tạo</th>
                <th className="px-4 py-3 font-medium">Số sản phẩm</th>
                <th className="px-4 py-3 text-right font-medium">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {categories.items.map((category) => (
                <tr className="border-t" key={category.id}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{category.name}</div>
                    {category.description ? (
                      <div className="line-clamp-1 text-xs text-muted-foreground">
                        {category.description}
                      </div>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {category.slug || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      tone={category.isActive ? "success" : "neutral"}
                    >
                      {category.isActive ? "Hoạt động" : "Ngừng"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(category.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-4 py-3">
                    {category._count?.products ?? 0}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        className={buttonVariants({
                          size: "sm",
                          variant: "outline",
                        })}
                        href={`/admin/categories/${category.id}/edit`}
                      >
                        <Edit className="size-4" />
                        Sửa
                      </Link>
                      <CategoryDeleteDialog
                        action={deleteCategoryAction.bind(null, category.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {!categories.items.length ? (
                <tr>
                  <td
                    className="px-4 py-10 text-center text-muted-foreground"
                    colSpan={6}
                  >
                    Chưa có danh mục.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </AdminTable>

          <AdminPagination
            itemLabel="danh mục"
            limit={categories.meta.limit}
            limitOptions={[5, 10, 20, 50]}
            page={categories.meta.page}
            total={categories.meta.total}
            totalPages={categories.meta.totalPages}
          />
        </>
      )}
    </AdminPage>
  );
}
