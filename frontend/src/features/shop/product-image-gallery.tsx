'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProductImage } from './types';

export function ProductImageGallery({
  images,
  productName,
}: {
  images: ProductImage[] | null | undefined;
  productName: string;
}) {
  const safeImages = useMemo(
    () => (images ?? []).filter((image) => Boolean(image.imageUrl)),
    [images],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  return (
    <section className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-muted/60 shadow-sm shadow-stone-950/5">
        {activeImage ? (
          <Image
            alt={activeImage.alt ?? productName}
            className="object-cover"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            src={activeImage.imageUrl}
            unoptimized
          />
        ) : (
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 bg-muted/70 text-center text-muted-foreground">
            <div className="flex size-14 items-center justify-center rounded-full bg-card text-primary shadow-sm shadow-stone-950/5">
              <ImageIcon className="size-7" />
            </div>
            <div>
              <div className="font-medium text-foreground">Chưa có hình ảnh</div>
              <div className="mt-1 text-sm">Sản phẩm này chưa được cập nhật ảnh.</div>
            </div>
          </div>
        )}
      </div>

      {safeImages.length > 1 ? (
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
          {safeImages.map((image, index) => (
            <button
              aria-label={`Xem ảnh ${index + 1}`}
              className={cn(
                'relative aspect-square overflow-hidden rounded-lg border bg-muted transition-all hover:border-primary/50',
                index === activeIndex && 'border-primary ring-2 ring-primary/20',
              )}
              key={image.id ?? image.imageUrl}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <Image
                alt={image.alt ?? `${productName} ${index + 1}`}
                className="object-cover"
                fill
                sizes="96px"
                src={image.imageUrl}
                unoptimized
              />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
