import Link from "next/link";
import { Edit, Package, Plus, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { AdminProductFilterForm } from "@/components/admin/admin-filter-forms";
import { ActionResultForm } from "@/components/shared/action-result-form";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { SubmitButton } from "@/components/shared/loading-button";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  deleteProductAction,
  updateProductStatusAction,
} from "@/features/catalog/actions";
import { getCategories, getProducts } from "@/features/catalog/api";
import type { ProductStatus } from "@/features/catalog/types";
import { getLabel, productStatusLabel } from "@/constants/labels";

const statuses: Array<ProductStatus | "ALL"> = [
  "ALL",
  "ACTIVE",
  "INACTIVE",
  "OUT_OF_STOCK",
];

function statusTone(status: ProductStatus) {
  if (status === "ACTIVE") return "success";
  if (status === "OUT_OF_STOCK") return "warning";
  if (status === "DELETED") return "danger";
  return "neutral";
}

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(params),
  ]);

  const page = products.meta.page;

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Link className={buttonVariants()} href="/admin/products/new">
            <Plus className="size-4" />
            Sản phẩm mới
          </Link>
        }
        icon={Package}
        description="Tìm kiếm, lọc và quản lý sản phẩm. Sản phẩm được xóa mềm."
        title="Sản phẩm"
      />
      <AdminProductFilterForm
        categories={categories}
        initialCategoryId={params.categoryId ?? ""}
        initialSearch={params.search ?? ""}
        initialStatus={params.status ?? ""}
        statusLabels={productStatusLabel}
        statuses={statuses}
      />
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Sản phẩm</th>
              <th className="px-4 py-3 font-medium">Danh mục</th>
              <th className="px-4 py-3 font-medium">Giá</th>
              <th className="px-4 py-3 font-medium">Tồn kho</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 text-right font-medium">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.items.map((product) => (
              <tr className="border-t" key={product.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {product.slug}
                  </div>
                </td>
                <td className="px-4 py-3">{product.category.name}</td>
                <td className="px-4 py-3">
                  {Number(product.price).toLocaleString()} VND
                </td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone={statusTone(product.status)}>
                    {getLabel(productStatusLabel, product.status)}
                  </StatusBadge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      className={buttonVariants({
                        size: "sm",
                        variant: "outline",
                      })}
                      href={`/admin/products/${product.id}/edit`}
                    >
                      <Edit className="size-4" />
                      Sửa
                    </Link>
                    <ActionResultForm
                      action={updateProductStatusAction.bind(
                        null,
                        product.id,
                        product.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                      )}
                      errorTitle="Không thể cập nhật sản phẩm"
                    >
                      <SubmitButton
                        loadingText="Đang cập nhật..."
                        size="sm"
                        type="submit"
                        variant="outline"
                      >
                        {product.status === "ACTIVE" ? "Tắt" : "Bật"}
                      </SubmitButton>
                    </ActionResultForm>
                    <ConfirmDeleteDialog
                      action={deleteProductAction.bind(null, product.id)}
                      description="Bạn có chắc chắn muốn xoá sản phẩm này không? Dữ liệu sẽ được ẩn khỏi hệ thống nhưng vẫn được lưu trong lịch sử."
                      loadingText="Đang xoá..."
                      trigger={
                        <Button size="sm" type="button" variant="outline">
                          <Trash2 className="size-4" />
                          Xoá
                        </Button>
                      }
                    />
                  </div>
                </td>
              </tr>
            ))}
            {!products.items.length ? (
              <tr>
                <td
                  className="px-4 py-10 text-center text-muted-foreground"
                  colSpan={6}
                >
                  No products found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {products.meta.page} of {Math.max(products.meta.totalPages, 1)} -{" "}
          {products.meta.total} products
        </span>
        <div className="flex gap-2">
          <Link
            className={buttonVariants({ size: "sm", variant: "outline" })}
            href={{
              pathname: "/admin/products",
              query: { ...params, page: String(Math.max(1, page - 1)) },
            }}
          >
            Trước
          </Link>
          <Link
            className={buttonVariants({ size: "sm", variant: "outline" })}
            href={{
              pathname: "/admin/products",
              query: { ...params, page: String(page + 1) },
            }}
          >
            Tiếp
          </Link>
        </div>
      </div>
    </div>
  );
}
