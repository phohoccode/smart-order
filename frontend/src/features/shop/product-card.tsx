import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, CircleDollarSign, CircleSlash, Eye, ShoppingCart, Star, Tag } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { SubmitButton } from '@/components/shared/loading-button';
import { StatusBadge } from '@/components/shared/status-badge';
import { addToCartFormAction } from './actions';
import type { Product } from './types';

export function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images[0]?.imageUrl;
  const isAvailable = product.stock > 0;

  return (
    <article className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-stone-950/5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md hover:shadow-stone-950/10">
      <Link className="relative block aspect-[4/3] overflow-hidden bg-muted/70" href={`/products/${product.slug}`}>
        {imageUrl ? (
          <Image
            alt={product.name}
            className="object-cover"
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={imageUrl}
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">Chưa có ảnh</div>
        )}
      </Link>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-3">
            <Link className="font-medium text-foreground transition-colors hover:text-primary hover:underline" href={`/products/${product.slug}`}>{product.name}</Link>
            <StatusBadge tone={isAvailable ? 'success' : 'neutral'}>
              {isAvailable ? <CheckCircle className="size-3.5" /> : <CircleSlash className="size-3.5" />}
              {isAvailable ? 'Còn hàng' : 'Hết hàng'}
            </StatusBadge>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Tag className="size-3.5" />
            {product.category.name}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-500" />
            {product.reviewCount
              ? `${Number(product.averageRating ?? 0).toFixed(1)} (${product.reviewCount})`
              : 'Chưa có đánh giá'}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <CircleDollarSign className="size-4 text-primary" />
            {Number(product.price).toLocaleString()} VND
          </div>
          <form action={addToCartFormAction.bind(null, product.id)}>
            <SubmitButton disabled={!isAvailable} loadingText="Đang thêm..." size="sm" type="submit"><ShoppingCart className="size-4" />Thêm</SubmitButton>
          </form>
        </div>
        <Link className={buttonVariants({ size: 'sm', variant: 'outline' })} href={`/products/${product.slug}`}><Eye className="size-4" />Xem chi tiết</Link>
      </div>
    </article>
  );
}
