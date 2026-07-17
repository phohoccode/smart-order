'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useTransition } from 'react';
import { appToast } from '@/lib/toast';
import {
  AlertCircle,
  Bot,
  CheckCircle2,
  Eye,
  ImageIcon,
  Loader2,
  Send,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  LoadingRegion,
  ProductGridSkeleton,
} from '@/components/shared/loading-skeletons';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { addToCartAction, getCartAction } from '@/features/shop/actions';
import { getCartUpdatedEventDetail } from '@/features/shop/cart-count';
import { getErrorMessage } from '@/lib/api-error';
import { cn } from '@/lib/utils';
import { recommendProductAction } from './actions';
import type {
  AiBudget,
  AiFoodType,
  AiRecommendationRequest,
  AiRecommendationResponse,
  AiRecommendedProduct,
} from './types';

const quickPrompts = [
  'Món dưới 50.000đ',
  'Đồ uống',
  'Món ăn nhẹ',
  'Cà phê',
  'Trà',
  'Combo cho 2 người',
  'Món bán chạy',
];

const budgetOptions: Array<{ value: AiBudget; label: string }> = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'UNDER_30000', label: 'Dưới 30.000đ' },
  { value: 'UNDER_50000', label: 'Dưới 50.000đ' },
  { value: 'UNDER_100000', label: 'Dưới 100.000đ' },
];

const foodTypeOptions: Array<{ value: AiFoodType; label: string }> = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'DRINK', label: 'Đồ uống' },
  { value: 'SNACK', label: 'Đồ ăn nhẹ' },
  { value: 'COFFEE', label: 'Cà phê' },
  { value: 'TEA', label: 'Trà' },
];

const peopleOptions = [
  { value: '1', label: '1 người' },
  { value: '2', label: '2 người' },
  { value: '4', label: '3-4 người' },
];

function formatCurrency(value: number) {
  return `${new Intl.NumberFormat('vi-VN').format(value)} VNĐ`;
}

function buildRequest(
  message: string,
  budget: AiBudget,
  foodType: AiFoodType,
  peopleCount: string,
): AiRecommendationRequest {
  return {
    message,
    budget: budget === 'ALL' ? undefined : budget,
    foodType: foodType === 'ALL' ? undefined : foodType,
    peopleCount: Number(peopleCount),
  };
}

function ProductImage({ product }: { product: AiRecommendedProduct }) {
  if (!product.imageUrl) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-muted">
        <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground">
          <ImageIcon className="size-8 text-primary/70" />
          Chưa có hình ảnh
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
      <Image
        alt={product.name}
        className="object-cover transition-transform duration-200 group-hover/card:scale-[1.03]"
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        src={product.imageUrl}
        unoptimized
      />
    </div>
  );
}

function RecommendedProductCard({
  adding,
  added,
  onAdd,
  product,
}: {
  adding: boolean;
  added: boolean;
  onAdd: () => void;
  product: AiRecommendedProduct;
}) {
  const outOfStock = product.stock <= 0 || product.status !== 'ACTIVE';

  return (
    <Card className="transition-shadow hover:shadow-md hover:shadow-stone-950/10">
      <CardContent className="space-y-4">
        <ProductImage product={product} />
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-2 font-semibold text-foreground">
                {product.name}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {product.categoryName}
              </p>
            </div>
            <Badge
              className={cn(
                'shrink-0',
                outOfStock
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-emerald-50 text-emerald-700',
              )}
              variant="secondary"
            >
              {outOfStock ? 'Hết hàng' : 'Còn hàng'}
            </Badge>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-semibold text-primary">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs text-muted-foreground">
              Còn {product.stock} sản phẩm
            </p>
          </div>
          <p className="rounded-lg bg-accent/70 p-3 text-sm text-muted-foreground">
            {product.reason}
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            disabled={adding || added || outOfStock}
            type="button"
            variant={added ? 'outline' : 'default'}
            onClick={onAdd}
          >
            {adding ? (
              <Loader2 className="size-4 animate-spin" />
            ) : added ? (
              <CheckCircle2 className="size-4" />
            ) : (
              <ShoppingCart className="size-4" />
            )}
            {adding ? 'Đang thêm...' : added ? 'Đã thêm' : 'Thêm vào giỏ'}
          </Button>
          <Link
            className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
            href={`/products/${product.slug}`}
          >
            <Eye className="size-4" />
            Xem chi tiết
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export function AiRecommendationPage({
  systemName = 'SmartOrder',
}: {
  systemName?: string;
}) {
  const [message, setMessage] = useState('');
  const [budget, setBudget] = useState<AiBudget>('ALL');
  const [foodType, setFoodType] = useState<AiFoodType>('ALL');
  const [peopleCount, setPeopleCount] = useState('1');
  const [result, setResult] = useState<AiRecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [addedProductIds, setAddedProductIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [addingProductIds, setAddingProductIds] = useState<
    Record<string, boolean>
  >({});
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let ignore = false;

    void getCartAction()
      .then((cart) => {
        if (ignore) return;
        setAddedProductIds(new Set(cart.items.map((item) => item.productId)));
        window.dispatchEvent(
          new CustomEvent('smartorder:cart-updated', {
            detail: getCartUpdatedEventDetail(cart),
          }),
        );
      })
      .catch(() => {
        if (!ignore) setAddedProductIds(new Set());
      });

    return () => {
      ignore = true;
    };
  }, []);

  function requestRecommendation(nextMessage = message) {
    const trimmed = nextMessage.trim();
    if (trimmed.length < 3) {
      const text = 'Vui lòng mô tả món ăn hoặc đồ uống bạn muốn.';
      setError(text);
      appToast.error(text);
      return;
    }

    startTransition(async () => {
      setError(null);
      try {
        const data = await recommendProductAction(
          buildRequest(trimmed, budget, foodType, peopleCount),
        );
        setResult(data);
      } catch (err) {
        const text =
          getErrorMessage(err) ||
          'Không thể tư vấn món lúc này. Vui lòng thử lại sau.';
        setError(text);
        appToast.error(text);
      }
    });
  }

  function handleQuickPrompt(prompt: string) {
    setMessage(prompt);
    requestRecommendation(prompt);
  }

  function addProduct(productId: string) {
    if (addingProductIds[productId] || addedProductIds.has(productId)) return;

    setAddingProductIds((value) => ({ ...value, [productId]: true }));

    void (async () => {
      try {
        const cart = await addToCartAction(productId);
        setAddedProductIds(new Set(cart.items.map((item) => item.productId)));
        window.dispatchEvent(
          new CustomEvent('smartorder:cart-updated', {
            detail: getCartUpdatedEventDetail(cart),
          }),
        );
        appToast.success('Đã thêm sản phẩm vào giỏ hàng.');
      } catch (err) {
        appToast.error(
          getErrorMessage(err) || 'Không thể thêm sản phẩm vào giỏ hàng.',
        );
      } finally {
        setAddingProductIds((value) => {
          const next = { ...value };
          delete next[productId];
          return next;
        });
      }
    })();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start">
      <Card className="lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            Nhu cầu của bạn
          </CardTitle>
          <CardDescription>
            Mô tả khẩu vị, ngân sách hoặc bữa ăn bạn đang cần.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              requestRecommendation();
            }}
          >
            <Textarea
              className="min-h-32 resize-none"
              disabled={isPending}
              placeholder="Ví dụ: Tôi muốn món dưới 50.000đ, ít ngọt, phù hợp cho 2 người"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <label className="space-y-1.5 text-sm font-medium">
                Ngân sách
                <Select
                  value={budget}
                  onValueChange={(value) => {
                    if (value) setBudget(value as AiBudget);
                  }}
                >
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
              <label className="space-y-1.5 text-sm font-medium">
                Loại món
                <Select
                  value={foodType}
                  onValueChange={(value) => {
                    if (value) setFoodType(value as AiFoodType);
                  }}
                >
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {foodTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
              <label className="space-y-1.5 text-sm font-medium">
                Số người
                <Select
                  value={peopleCount}
                  onValueChange={(value) => {
                    if (value) setPeopleCount(value);
                  }}
                >
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {peopleOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </label>
            </div>
            <Button
              className="w-full"
              disabled={isPending || message.trim().length < 3}
              type="submit"
            >
              {isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
              {isPending ? 'Đang tư vấn...' : 'Tư vấn món'}
            </Button>
          </form>

          <div className="space-y-3">
            <p className="text-sm font-medium">Gợi ý nhanh</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <Button
                  disabled={isPending}
                  key={prompt}
                  size="sm"
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickPrompt(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-5">
        {error ? (
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>Không thể tư vấn món</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        {isPending ? (
          <Card>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 rounded-lg bg-accent/60 p-4 text-sm text-muted-foreground">
                <Loader2 className="size-5 animate-spin text-primary" />
                {systemName} đang tìm món phù hợp...
              </div>
              <LoadingRegion label={`${systemName} đang tìm món phù hợp...`}>
                <ProductGridSkeleton
                  cards={4}
                  className="md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
                />
              </LoadingRegion>
            </CardContent>
          </Card>
        ) : result ? (
          <div className="space-y-5">
            <Card>
              <CardContent>
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Bot className="size-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium">Phản hồi từ {systemName}</p>
                    <p className="text-sm text-muted-foreground">
                      {result.reply}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {result.products.length ? (
              <div className="grid gap-4 md:grid-cols-2">
                {result.products.map((product) => (
                  <RecommendedProductCard
                    added={addedProductIds.has(product.id)}
                    adding={Boolean(addingProductIds[product.id])}
                    key={product.id}
                    product={product}
                    onAdd={() => addProduct(product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed bg-card px-6 py-12 text-center">
                <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-accent text-primary">
                  <Bot className="size-5" />
                </div>
                <h2 className="font-semibold">Chưa có món phù hợp</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bạn có thể mô tả rõ hơn về khẩu vị, loại món hoặc ngân sách.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed bg-card px-6 py-16 text-center shadow-sm shadow-stone-950/5">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-accent text-primary">
              <Sparkles className="size-6" />
            </div>
            <h2 className="text-lg font-semibold">
              Hãy nhập nhu cầu để {systemName} gợi ý món phù hợp.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Ví dụ: món dưới 50.000đ, cà phê ít ngọt, đồ uống cho 2 người.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
