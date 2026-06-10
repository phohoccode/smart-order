import Link from 'next/link';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/page-header';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { deleteProductAction, updateProductStatusAction } from '@/features/catalog/actions';
import { getCategories, getProducts } from '@/features/catalog/api';
import type { ProductStatus } from '@/features/catalog/types';

const statuses: Array<ProductStatus | 'ALL'> = ['ALL', 'ACTIVE', 'INACTIVE', 'OUT_OF_STOCK'];

function statusTone(status: ProductStatus) {
  if (status === 'ACTIVE') return 'success';
  if (status === 'OUT_OF_STOCK') return 'warning';
  if (status === 'DELETED') return 'danger';
  return 'neutral';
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
          <Link className={buttonVariants()} href="/admin/products/new"><Plus className="size-4" />Sản phẩm mới</Link>
        }
        description="Tìm kiếm, lọc và quản lý sản phẩm. Sản phẩm được xóa mềm."
        title="Sản phẩm"
      />
      <form className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_220px_180px_auto]">
        <Input defaultValue={params.search ?? ''} name="search" placeholder="Tìm kiếm sản phẩm" />
        <select className="h-11 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={params.categoryId ?? ''} name="categoryId">
          <option value="">Tất cả danh mục</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <select className="h-11 rounded-lg border border-input bg-card px-3 text-sm" defaultValue={params.status ?? 'ALL'} name="status">
          {statuses.map((status) => (
            <option key={status} value={status === 'ALL' ? '' : status}>{status}</option>
          ))}
        </select>
        <SubmitButton loadingText="Đang lọc..." type="submit">Lọc</SubmitButton>
      </form>
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Sản phẩm</th>
              <th className="px-4 py-3 font-medium">Danh mục</th>
              <th className="px-4 py-3 font-medium">Giá</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Trạng thái</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.items.map((product) => (
              <tr className="border-t" key={product.id}>
                <td className="px-4 py-3">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-xs text-muted-foreground">{product.slug}</div>
                </td>
                <td className="px-4 py-3">{product.category.name}</td>
                <td className="px-4 py-3">{Number(product.price).toLocaleString()} VND</td>
                <td className="px-4 py-3">{product.stock}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone={statusTone(product.status)}>{product.status}</StatusBadge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/admin/products/${product.id}/edit`}><Edit className="size-4" />Sửa</Link>
                    <form action={updateProductStatusAction.bind(null, product.id, product.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE')}>
                      <SubmitButton loadingText="Đang cập nhật..." size="sm" type="submit" variant="outline">
                        {product.status === 'ACTIVE' ? 'Disable' : 'Enable'}
                      </SubmitButton>
                    </form>
                    <form action={deleteProductAction.bind(null, product.id)}>
                      <SubmitButton loadingText="Đang xóa..." size="sm" type="submit" variant="outline">
                        <Trash2 className="size-4" />
                        Xóa
                      </SubmitButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {!products.items.length ? (
              <tr>
                <td className="px-4 py-10 text-center text-muted-foreground" colSpan={6}>
                  No products found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {products.meta.page} of {Math.max(products.meta.totalPages, 1)} - {products.meta.total} products
        </span>
        <div className="flex gap-2">
          <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={{ pathname: '/admin/products', query: { ...params, page: String(Math.max(1, page - 1)) } }}>Trước</Link>
          <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={{ pathname: '/admin/products', query: { ...params, page: String(page + 1) } }}>Tiếp</Link>
        </div>
      </div>
    </div>
  );
}



