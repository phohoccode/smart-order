import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ProductImageUpload } from './product-image-upload';
import type { Category, Product } from './types';

const productStatuses = ['ACTIVE', 'INACTIVE', 'OUT_OF_STOCK'] as const;

export function ProductForm({
  categories,
  product,
  action,
}: {
  categories: Category[];
  product?: Product;
  action: (formData: FormData) => Promise<void>;
}) {
  const imageUrl = product?.images[0]?.imageUrl ?? '';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Product details</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <Input id="name" name="name" required defaultValue={product?.name ?? ''} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="slug">Slug</label>
            <Input id="slug" name="slug" defaultValue={product?.slug ?? ''} placeholder="Auto generated if empty" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="categoryId">Category</label>
            <select
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              defaultValue={product?.categoryId ?? categories[0]?.id ?? ''}
              id="categoryId"
              name="categoryId"
              required
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="status">Status</label>
            <select
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              defaultValue={product?.status ?? 'ACTIVE'}
              id="status"
              name="status"
            >
              {productStatuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="price">Price</label>
            <Input id="price" min="0" name="price" required step="1000" type="number" defaultValue={product?.price ?? '0'} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="stock">Stock</label>
            <Input id="stock" min="0" name="stock" required type="number" defaultValue={product?.stock ?? 0} />
          </div>
          <ProductImageUpload initialImageUrl={imageUrl} />
          <div className="space-y-2 lg:col-span-2">
            <label className="text-sm font-medium" htmlFor="description">Description</label>
            <Textarea id="description" name="description" defaultValue={product?.description ?? ''} />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium lg:col-span-2">
            <Checkbox name="isFeatured" defaultChecked={product?.isFeatured ?? false} />
            Featured product
          </label>
          <div className="flex items-center justify-end gap-2 lg:col-span-2">
            <Link className={buttonVariants({ variant: 'outline' })} href="/admin/products">Cancel</Link>
            <Button type="submit">Save product</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}