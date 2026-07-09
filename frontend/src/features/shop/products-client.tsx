"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  CircleDollarSign,
  CircleSlash,
  Eye,
  Filter,
  Heart,
  Loader2,
  Package,
  Search,
  ShoppingCart,
  Tag,
} from "lucide-react";
import { appToast } from "@/lib/toast";
import { AiChatWidget } from "@/components/customer/ai-chat-widget";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { ConfirmDeleteDialog } from "@/components/shared/confirm-delete-dialog";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api";
import { getErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import {
  addFavoriteAction,
  removeFavoriteAction,
} from "@/features/favorites/actions";
import { addToCartAction, removeCartItemAction } from "./actions";
import { getCartUpdatedEventDetail } from "./cart-count";
import type { Cart, Category, PaginatedProduct, Product } from "./types";

type CartProductState = Record<string, { itemId: string; quantity: number }>;

function mapCartProduct(cart: Cart): CartProductState {
  return Object.fromEntries(
    cart.items.map((item) => [
      item.productId,
      { itemId: item.id, quantity: item.quantity },
    ]),
  );
}

function emitCartUpdated(cart: Cart) {
  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: getCartUpdatedEventDetail(cart),
    }),
  );
}

function emitCartProductStateUpdated(cartProduct: CartProductState) {
  const cartItemCount = Object.keys(cartProduct).length;
  const cartTotalQuantity = Object.values(cartProduct).reduce(
    (total, item) => total + item.quantity,
    0,
  );

  window.dispatchEvent(
    new CustomEvent("smartorder:cart-updated", {
      detail: {
        itemCount: cartItemCount,
        cartItemCount,
        cartTotalQuantity,
      },
    }),
  );
}

async function fetchProduct(params: Record<string, string>) {
  const query = new URLSearchParams(params).toString();
  return apiFetch<PaginatedProduct>(
    `/public/products${query ? `?${query}` : ""}`,
  );
}

export function ProductClient({
  aiEnabled = true,
  categories,
  initialCart,
  initialProduct,
  initialSearch,
  initialSort,
  orderingDisabledReason = null,
  initialCategoryId,
  initialLimit,
  initialFavoriteProductIds = [],
  userName,
}: {
  aiEnabled?: boolean;
  categories: Category[];
  initialCart: Cart;
  initialProduct: PaginatedProduct;
  initialSearch: string;
  initialSort: string;
  orderingDisabledReason?: string | null;
  initialCategoryId: string;
  initialLimit: string;
  initialFavoriteProductIds?: string[];
  userName?: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [sort, setSort] = useState(initialSort);
  const [products, setProduct] = useState(initialProduct);
  const [cartProduct, setCartProduct] = useState<CartProductState>(() =>
    mapCartProduct(initialCart),
  );
  const [busyProductIds, setBusyProductIds] = useState<Record<string, boolean>>(
    {},
  );
  const [favoriteProductIds, setFavoriteProductIds] = useState<
    Record<string, boolean>
  >(() =>
    Object.fromEntries(
      initialFavoriteProductIds.map((productId) => [productId, true]),
    ),
  );
  const [busyFavoriteIds, setBusyFavoriteIds] = useState<
    Record<string, boolean>
  >({});
  const [pendingRemoveProduct, setPendingRemoveProduct] =
    useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFiltering, startFilterTransition] = useTransition();

  const cartProductIds = useMemo(
    () => new Set(Object.keys(cartProduct)),
    [cartProduct],
  );

  useEffect(() => {
    function handleCartUpdated(event: Event) {
      const detail = (event as CustomEvent<{ cart?: Cart }>).detail;
      if (detail?.cart) {
        setCartProduct(mapCartProduct(detail.cart));
      }
    }

    window.addEventListener("smartorder:cart-updated", handleCartUpdated);
    return () =>
      window.removeEventListener("smartorder:cart-updated", handleCartUpdated);
  }, []);

  const activeLimit = products.meta.limit || Number(initialLimit) || 12;

  function buildProductParams(page: number, limit = activeLimit) {
    const params: Record<string, string> = {
      page: String(page),
      limit: String(limit),
      sort,
    };
    if (search.trim()) params.search = search.trim();
    if (categoryId) params.categoryId = categoryId;

    return params;
  }

  function replaceProductUrl(params: Record<string, string>) {
    const query = new URLSearchParams(params).toString();
    router.replace(`/products${query ? `?${query}` : ""}`, {
      scroll: false,
    });
  }

  function applyFilter() {
    startFilterTransition(async () => {
      setError(null);
      const params = buildProductParams(1);

      try {
        const nextProduct = await fetchProduct(params);
        setProduct(nextProduct);
        replaceProductUrl(params);
      } catch (err) {
        const message = getErrorMessage(err);
        setError(message);
        appToast.error(message);
      }
    });
  }

  function changePagination({ limit, page }: { limit: number; page: number }) {
    startFilterTransition(async () => {
      setError(null);
      const params = buildProductParams(page, limit);

      try {
        const nextProduct = await fetchProduct(params);
        setProduct(nextProduct);
        replaceProductUrl(params);
      } catch (err) {
        const message = getErrorMessage(err);
        setError(message);
        appToast.error(message);
      }
    });
  }

  async function toggleCart(product: Product) {
    if (busyProductIds[product.id]) return false;

    const current = cartProduct[product.id];
    const previous = cartProduct;
    setBusyProductIds((value) => ({ ...value, [product.id]: true }));
    setError(null);

    try {
      if (current) {
        const next = { ...cartProduct };
        delete next[product.id];
        setCartProduct(next);
        emitCartProductStateUpdated(next);

        try {
          const cart = await removeCartItemAction(current.itemId);
          setCartProduct(mapCartProduct(cart));
          emitCartUpdated(cart);
          appToast.success("Đã xoá sản phẩm khỏi giỏ hàng.");
        } catch (err) {
          setCartProduct(previous);
          emitCartProductStateUpdated(previous);
          const message = getErrorMessage(err);
          setError(message);
          appToast.error(message);
          return false;
        }
      } else {
        const next = {
          ...cartProduct,
          [product.id]: { itemId: `pending:${product.id}`, quantity: 1 },
        };
        setCartProduct(next);
        emitCartProductStateUpdated(next);

        const cart = await addToCartAction(product.id);
        setCartProduct(mapCartProduct(cart));
        emitCartUpdated(cart);
        appToast.success("Đã thêm sản phẩm vào giỏ hàng.");
      }
    } catch (err) {
      setCartProduct(previous);
      emitCartProductStateUpdated(previous);
      const message = getErrorMessage(err);
      setError(message);
      appToast.error(message);
      return false;
    } finally {
      setBusyProductIds((value) => {
        const next = { ...value };
        delete next[product.id];
        return next;
      });
    }

    return true;
  }

  async function toggleFavorite(product: Product) {
    if (busyFavoriteIds[product.id]) return;

    const previous = favoriteProductIds;
    const isFavorite = Boolean(favoriteProductIds[product.id]);
    setBusyFavoriteIds((value) => ({ ...value, [product.id]: true }));
    setFavoriteProductIds((value) => ({
      ...value,
      [product.id]: !isFavorite,
    }));

    const result = isFavorite
      ? await removeFavoriteAction(product.id)
      : await addFavoriteAction(product.id);

    if (result.success) {
      appToast.success(
        result.message ??
          (isFavorite ? "Đã xoá khỏi yêu thích." : "Đã thêm vào yêu thích."),
      );
    } else {
      setFavoriteProductIds(previous);
      appToast.error(result.message);
    }

    setBusyFavoriteIds((value) => {
      const next = { ...value };
      delete next[product.id];
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Sản phẩm" }]}
      />
      <PageHeader
        description={
          userName
            ? `Đang đăng nhập với ${userName}`
            : "Xem sản phẩm và thêm món vào giỏ hàng."
        }
        icon={Package}
        title="Sản phẩm"
      />
      {orderingDisabledReason ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {orderingDisabledReason} Bạn vẫn có thể xem sản phẩm, nhưng chưa thể
          thêm món mới vào giỏ hàng.
        </div>
      ) : null}
      <form
        className="grid gap-3 rounded-lg border bg-card p-4 shadow-sm shadow-stone-950/5 md:grid-cols-[1fr_220px_200px_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          applyFilter();
        }}
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            name="search"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Tìm kiếm sản phẩm"
            value={search}
          />
        </div>
        <select
          className="h-11 rounded-lg border border-input bg-card px-3 text-sm shadow-sm shadow-stone-950/5 outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20"
          name="categoryId"
          onChange={(event) => setCategoryId(event.target.value)}
          value={categoryId}
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select
          className="h-11 rounded-lg border border-input bg-card px-3 text-sm shadow-sm shadow-stone-950/5 outline-none transition-colors focus:border-primary focus:ring-3 focus:ring-primary/20"
          name="sort"
          onChange={(event) => setSort(event.target.value)}
          value={sort}
        >
          <option value="featured">Nổi bật</option>
          <option value="newest">Mới nhất</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="price_desc">Giá giảm dần</option>
          <option value="name_asc">Tên A-Z</option>
        </select>
        <Button disabled={isFiltering} type="submit">
          {isFiltering ? <Loader2 className="size-4 animate-spin" /> : null}
          {!isFiltering ? <Filter className="size-4" /> : null}
          {isFiltering ? "Đang lọc..." : "Lọc"}
        </Button>
      </form>

      {error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      ) : null}

      {isFiltering ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-stone-950/5"
              key={index}
            >
              <div className="aspect-[4/3] animate-pulse bg-muted" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                <div className="flex items-center justify-between gap-3">
                  <div className="h-5 w-24 animate-pulse rounded bg-muted" />
                  <div className="h-9 w-24 animate-pulse rounded bg-muted" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.items.map((product) => (
            <ProductCard
              inCart={cartProductIds.has(product.id)}
              isBusy={Boolean(busyProductIds[product.id])}
              isFavorite={Boolean(favoriteProductIds[product.id])}
              isFavoriteBusy={Boolean(busyFavoriteIds[product.id])}
              key={product.id}
              cartQuantity={cartProduct[product.id]?.quantity ?? 0}
              orderingDisabledReason={orderingDisabledReason}
              onRequestRemove={setPendingRemoveProduct}
              onToggleFavorite={toggleFavorite}
              onToggleCart={toggleCart}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center shadow-sm shadow-stone-950/5">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-accent text-primary">
            <Package className="size-6" />
          </div>
          <h2 className="font-semibold text-foreground">
            Không tìm thấy sản phẩm
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Hãy thử đổi từ khóa, danh mục hoặc sắp xếp để xem thêm sản phẩm phù
            hợp.
          </p>
          <Link
            className={cn(buttonVariants({ variant: "outline" }), "mt-5")}
            href="/products"
          >
            Xem tất cả sản phẩm
          </Link>
        </div>
      )}
      <ConfirmDeleteDialog
        description="Bạn có chắc chắn muốn xoá sản phẩm này khỏi giỏ hàng không?"
        loading={
          pendingRemoveProduct
            ? Boolean(busyProductIds[pendingRemoveProduct.id])
            : false
        }
        loadingText="Đang xoá..."
        onConfirm={async () => {
          if (!pendingRemoveProduct) return;
          const success = await toggleCart(pendingRemoveProduct);
          if (success) setPendingRemoveProduct(null);
        }}
        onOpenChange={(open) => {
          if (!open) setPendingRemoveProduct(null);
        }}
        open={Boolean(pendingRemoveProduct)}
        successText={null}
      />
      {aiEnabled ? <AiChatWidget /> : null}
      <CustomerPagination
        isLoading={isFiltering}
        itemLabel="sản phẩm"
        limit={products.meta.limit}
        limitOptions={[12, 24, 48]}
        onPaginationChange={changePagination}
        page={products.meta.page}
        total={products.meta.total}
        totalPages={products.meta.totalPages}
      />
    </div>
  );
}

export function ProductCard({
  cartQuantity,
  inCart,
  isBusy,
  isFavorite,
  isFavoriteBusy,
  onRequestRemove,
  onToggleFavorite,
  onToggleCart,
  orderingDisabledReason,
  product,
}: {
  cartQuantity: number;
  inCart: boolean;
  isBusy: boolean;
  isFavorite: boolean;
  isFavoriteBusy: boolean;
  orderingDisabledReason?: string | null;
  onRequestRemove: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onToggleCart: (product: Product) => void;
  product: Product;
}) {
  const imageUrl = product.images[0]?.imageUrl;
  const isAvailable = product.stock > 0;
  const addDisabled = Boolean(orderingDisabledReason) && !inCart;

  return (
    <article className="overflow-hidden rounded-lg border bg-card shadow-sm shadow-stone-950/5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md hover:shadow-stone-950/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted/70">
        <Link className="block h-full" href={`/products/${product.slug}`}>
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
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Chưa có ảnh
            </div>
          )}
        </Link>
        <Button
          aria-label={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
          className="absolute right-3 top-3 bg-card/90 shadow-sm backdrop-blur hover:bg-card"
          disabled={isFavoriteBusy}
          onClick={() => onToggleFavorite(product)}
          size="icon-sm"
          type="button"
          variant="outline"
        >
          {isFavoriteBusy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Heart
              className={cn(
                "size-4",
                isFavorite && "fill-red-500 text-red-500",
              )}
            />
          )}
        </Button>
      </div>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-3">
            <Link
              className="font-medium text-foreground line-clamp-1 transition-colors hover:text-primary hover:underline"
              href={`/products/${product.slug}`}
            >
              {product.name}
            </Link>
            <StatusBadge tone={isAvailable ? "success" : "neutral"}>
              {isAvailable ? (
                <CheckCircle className="size-3.5" />
              ) : (
                <CircleSlash className="size-3.5" />
              )}
              {isAvailable ? "Còn hàng" : "Hết hàng"}
            </StatusBadge>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Tag className="size-3.5" />
            {product.category.name}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-semibold">
            <CircleDollarSign className="size-4 text-primary" />
            {Number(product.price).toLocaleString()} VND
          </div>
          <Button
            className="min-w-28"
            disabled={!isAvailable || isBusy || addDisabled}
            onClick={() => {
              if (inCart) {
                onRequestRemove(product);
                return;
              }
              onToggleCart(product);
            }}
            size="sm"
            title={
              inCart
                ? "Bấm để xoá khỏi giỏ hàng"
                : addDisabled
                  ? (orderingDisabledReason ?? undefined)
                  : undefined
            }
            type="button"
            variant={inCart ? "outline" : "default"}
          >
            {isBusy ? (
              <Loader2 className="size-4 animate-spin" />
            ) : inCart ? (
              <CheckCircle className="size-4" />
            ) : (
              <ShoppingCart className="size-4" />
            )}
            {inCart
              ? `Trong giỏ (${cartQuantity.toLocaleString("vi-VN")})`
              : addDisabled
                ? "Tạm dừng"
                : "Thêm"}
          </Button>
        </div>
        <Link
          className={cn(
            buttonVariants({ size: "sm", variant: "outline" }),
            "w-full",
          )}
          href={`/products/${product.slug}`}
        >
          <Eye className="size-4" />
          Xem chi tiết
        </Link>
      </div>
    </article>
  );
}
