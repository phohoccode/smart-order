import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/status-badge';
import { addToCartAction } from './actions';
import type { Product } from './types';

export function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images[0]?.imageUrl;
  const isAvailable = product.stock > 0;

  return (
    <article className="overflow-hidden rounded-lg border bg-background">
      <Link className="block aspect-[4/3] bg-muted" href={`/products/${product.slug}`}>
        {imageUrl ? (
          <img alt={product.name} className="h-full w-full object-cover" src={imageUrl} />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">No image</div>
        )}
      </Link>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-3">
            <Link className="font-medium hover:underline" href={`/products/${product.slug}`}>{product.name}</Link>
            <StatusBadge tone={isAvailable ? 'success' : 'warning'}>{isAvailable ? 'In stock' : 'Out'}</StatusBadge>
          </div>
          <div className="text-xs text-muted-foreground">{product.category.name}</div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="font-semibold">{Number(product.price).toLocaleString()} VND</div>
          <form action={addToCartAction.bind(null, product.id)}>
            <Button disabled={!isAvailable} size="sm" type="submit"><ShoppingCart className="size-4" />Add</Button>
          </form>
        </div>
        <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/products/${product.slug}`}>View details</Link>
      </div>
    </article>
  );
}