'use client';

import { useMemo, useState, useTransition } from 'react';
import { Loader2, Minus, Plus, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { addToCartAction } from './actions';
import type { Product } from './types';

function clampQuantity(value: number, stock: number) {
  if (stock <= 0) return 0;
  if (!Number.isFinite(value)) return 1;
  return Math.min(Math.max(1, Math.trunc(value)), stock);
}

export function ProductPurchaseCard({ product }: { product: Product }) {
  const stock = Number(product.stock ?? 0);
  const isAvailable = stock > 0;
  const [quantity, setQuantity] = useState(() => clampQuantity(1, stock));
  const [isAdded, setIsAdded] = useState(false);
  const [isPending, startTransition] = useTransition();

  const helperText = useMemo(() => {
    if (!isAvailable) return 'Sản phẩm hiện đã hết hàng';
    return `Có thể đặt tối đa ${stock.toLocaleString('vi-VN')} sản phẩm`;
  }, [isAvailable, stock]);

  function updateQuantity(nextValue: number) {
    setIsAdded(false);
    setQuantity(clampQuantity(nextValue, stock));
  }

  function addToCart() {
    if (!isAvailable || isPending) return;

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.set('quantity', String(quantity));
        const cart = await addToCartAction(product.id, formData);
        window.dispatchEvent(
          new CustomEvent('smartorder:cart-updated', {
            detail: { itemCount: cart.itemCount },
          }),
        );
        setIsAdded(true);
        toast.success('Đã thêm sản phẩm vào giỏ hàng.');
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Không thể thêm sản phẩm vào giỏ hàng.';
        toast.error(message);
      }
    });
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-5 shadow-sm shadow-stone-950/5">
      <div className="space-y-2">
        <label className="text-sm font-medium" htmlFor="quantity">
          Số lượng
        </label>
        <div className="flex items-center gap-2">
          <Button
            aria-label="Giảm số lượng"
            disabled={!isAvailable || quantity <= 1 || isPending}
            onClick={() => updateQuantity(quantity - 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Minus className="size-4" />
          </Button>
          <input
            className="h-11 w-24 rounded-lg border border-input bg-card px-3 text-center text-sm font-medium outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
            disabled={!isAvailable || isPending}
            id="quantity"
            max={stock || undefined}
            min={isAvailable ? 1 : 0}
            name="quantity"
            onChange={(event) => updateQuantity(Number(event.target.value))}
            type="number"
            value={quantity}
          />
          <Button
            aria-label="Tăng số lượng"
            disabled={!isAvailable || quantity >= stock || isPending}
            onClick={() => updateQuantity(quantity + 1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <Plus className="size-4" />
          </Button>
        </div>
        <p className={isAvailable ? 'text-xs text-muted-foreground' : 'text-sm font-medium text-destructive'}>
          {helperText}
        </p>
      </div>

      <Button
        className="h-11 w-full"
        disabled={!isAvailable || isPending}
        onClick={addToCart}
        type="button"
      >
        {isPending ? <Loader2 className="size-4 animate-spin" /> : <ShoppingCart className="size-4" />}
        {isPending ? 'Đang thêm...' : isAdded ? 'Trong giỏ' : 'Thêm vào giỏ'}
      </Button>
    </div>
  );
}