import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { StatusBadge } from '@/components/shared/status-badge';
import { addToCartAction } from '@/features/shop/actions';
import { getPublicProduct } from '@/features/shop/api';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getPublicProduct(slug);
  const imageUrl = product.images[0]?.imageUrl;
  const isAvailable = product.stock > 0;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader description={product.category.name} title={product.name} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="overflow-hidden rounded-lg border bg-muted">
          {imageUrl ? (
            <img alt={product.name} className="aspect-[4/3] w-full object-cover" src={imageUrl} />
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center text-sm text-muted-foreground">No image</div>
          )}
        </div>
        <aside className="space-y-5 rounded-lg border p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-2xl font-semibold">{Number(product.price).toLocaleString()} VND</div>
            <StatusBadge tone={isAvailable ? 'success' : 'warning'}>{isAvailable ? 'In stock' : 'Out of stock'}</StatusBadge>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{product.description ?? 'No description available.'}</p>
          <div className="text-sm text-muted-foreground">Stock: {product.stock}</div>
          <form action={addToCartAction.bind(null, product.id)} className="flex items-end gap-3">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="quantity">Quantity</label>
              <input className="h-10 w-24 rounded-md border bg-background px-3 text-sm" defaultValue={1} id="quantity" min={1} max={product.stock} name="quantity" type="number" />
            </div>
            <Button disabled={!isAvailable} type="submit"><ShoppingCart className="size-4" />Add to cart</Button>
          </form>
          <Link className={buttonVariants({ variant: 'outline' })} href="/products">Back to products</Link>
        </aside>
      </div>
    </div>
  );
}