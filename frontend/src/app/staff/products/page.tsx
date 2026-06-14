import { Package } from "lucide-react";
import { AdminPagination } from "@/components/admin/admin-pagination";
import { ForbiddenState } from "@/components/shared/forbidden-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { productStatusLabel, getLabel } from "@/constants/labels";
import { getProducts } from "@/features/catalog/api";
import { hasStaffPermission } from "@/lib/staff-permissions";

function formatCurrency(value: string) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(value))} VNĐ`;
}

export default async function StaffProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!(await hasStaffPermission("products:manage"))) {
    return <ForbiddenState />;
  }

  const params = await searchParams;
  const products = await getProducts({
    limit: params.limit ?? "10",
    page: params.page ?? "1",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Xem nhanh các sản phẩm đang được quản lý trong hệ thống."
        icon={Package}
        title="Sản phẩm"
      />
      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Sản phẩm</th>
                  <th className="px-4 py-3 font-medium">Danh mục</th>
                  <th className="px-4 py-3 font-medium">Giá</th>
                  <th className="px-4 py-3 font-medium">Tồn kho</th>
                  <th className="px-4 py-3 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {products.items.map((product) => (
                  <tr className="border-t" key={product.id}>
                    <td className="px-4 py-3 font-medium">{product.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {product.category?.name ?? "-"}
                    </td>
                    <td className="px-4 py-3">{formatCurrency(product.price)}</td>
                    <td className="px-4 py-3">{product.stock}</td>
                    <td className="px-4 py-3">
                      <StatusBadge>
                        {getLabel(productStatusLabel, product.status)}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
                {!products.items.length ? (
                  <tr>
                    <td className="px-4 py-10 text-center text-muted-foreground" colSpan={5}>
                      Chưa có sản phẩm.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      <AdminPagination
        itemLabel="sản phẩm"
        limit={products.meta.limit}
        limitOptions={[5, 10, 20, 50]}
        page={products.meta.page}
        total={products.meta.total}
        totalPages={products.meta.totalPages}
      />
    </div>
  );
}
