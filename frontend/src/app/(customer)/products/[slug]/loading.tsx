import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function ProductDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-8">
      <div className="h-5 w-64 animate-pulse rounded bg-muted" />
      <div className={cn(buttonVariants({ variant: 'outline' }), 'w-fit opacity-60')}>
        <ArrowLeft className="size-4" />
        Quay lại danh sách sản phẩm
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px]">
        <div className="aspect-[4/3] animate-pulse rounded-xl border bg-muted" />
        <div className="space-y-5">
          <div className="space-y-5 rounded-xl border bg-card p-5 shadow-sm shadow-stone-950/5">
            <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
            <div className="h-9 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-10 w-40 animate-pulse rounded bg-muted" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-muted" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div className="h-14 animate-pulse rounded-lg bg-muted" key={index} />
              ))}
            </div>
          </div>
          <div className="h-44 animate-pulse rounded-xl border bg-card" />
        </div>
      </div>
    </div>
  );
}