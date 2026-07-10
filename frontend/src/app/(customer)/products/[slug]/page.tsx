import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, PackageCheck, Star, Tag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { StatusBadge } from "@/components/shared/status-badge";
import { getFavoriteProductIds } from "@/features/favorites/api";
import { ProductFavoriteButton } from "@/features/favorites/product-favorite-button";
import { ProductImageGallery } from "@/features/shop/product-image-gallery";
import { ProductPurchaseCard } from "@/features/shop/product-purchase-card";
import { getPublicSettings } from "@/features/settings/api";
import {
  getOrderingDisabledReason,
  getSystemDisplayName,
} from "@/features/settings/settings-ui";
import { getCurrentCart } from "@/services/cart.service";
import { getProductBySlug, getProducts } from "@/services/product.service";
import type { CartItem, Product } from "@/services/types";
import { cn } from "@/lib/utils";
import { getAuthSession } from "@/lib/auth";
import { absoluteUrl, buildMetadata, defaultOgImage, JsonLd } from "@/lib/seo";

type ProductCartItem = Pick<CartItem, "id" | "productId" | "quantity">;

function formatPrice(value: string | number) {
  const amount = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(amount)) return "Liên hệ";
  return `${amount.toLocaleString("vi-VN")} VNĐ`;
}

function isNotFoundError(error: unknown) {
  if (!(error instanceof Error)) return false;
  const message = error.message.toLowerCase();
  return message.includes("not found") || message.includes("404");
}

async function getRelatedProducts(product: Product) {
  try {
    const related = await getProducts({
      categoryId: product.categoryId,
      limit: "4",
      page: "1",
      sort: "featured",
    });

    return related.items.filter((item) => item.id !== product.id).slice(0, 3);
  } catch {
    return [];
  }
}

async function getProductCartItem(
  productId: string,
): Promise<ProductCartItem | null> {
  try {
    const cart = await getCurrentCart();
    const item = cart.items.find((cartItem) => cartItem.productId === productId);

    if (!item) return null;

    return {
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
    };
  } catch {
    return null;
  }
}

function getProductSeoDescription(product: Product, systemName = "SmartOrder") {
  const description = product.description?.trim();
  if (description) return description.slice(0, 160);
  return `${product.name} thuộc danh mục ${product.category.name}, đang được bán tại ${systemName}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  try {
    const [product, settings] = await Promise.all([
      getProductBySlug(slug),
      getPublicSettings().catch(() => null),
    ]);
    const image = product.images?.[0]?.imageUrl || defaultOgImage;
    return buildMetadata({
      canonical: `/products/${product.slug}`,
      description: getProductSeoDescription(
        product,
        getSystemDisplayName(settings),
      ),
      image,
      title: product.name || "Chi tiết sản phẩm",
    });
  } catch {
    return buildMetadata({
      canonical: `/products/${slug}`,
      description: "Sản phẩm có thể đã ngừng bán hoặc đường dẫn không còn hợp lệ.",
      noIndex: true,
      title: "Không tìm thấy sản phẩm",
    });
  }
}
export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let product: Product;

  try {
    product = await getProductBySlug(slug);
  } catch (error) {
    if (isNotFoundError(error)) {
      return <ProductNotFound />;
    }

    return <ProductError />;
  }

  const isAvailable = product.stock > 0;
  const productImage = product.images?.[0]?.imageUrl || defaultOgImage;
  const session = await getAuthSession();
  const canUseFavorites = session?.user.role === "CUSTOMER";
  const [relatedProducts, cartItem, settings, favorites] = await Promise.all([
    getRelatedProducts(product),
    getProductCartItem(product.id),
    getPublicSettings().catch(() => null),
    canUseFavorites
      ? getFavoriteProductIds().catch((): { productIds: string[] } => ({
          productIds: [],
        }))
      : Promise.resolve({ productIds: [] as string[] }),
  ]);
  const productDescription = getProductSeoDescription(
    product,
    getSystemDisplayName(settings),
  );
  const orderingDisabledReason = getOrderingDisabledReason(settings);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: productDescription,
          image: [absoluteUrl(productImage)],
          sku: product.slug,
          category: product.category.name,
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/products/${product.slug}`),
            price: Number(product.price),
            priceCurrency: "VND",
            availability: isAvailable
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
          ...(product.reviewCount
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: Number(product.averageRating ?? 0).toFixed(1),
                  reviewCount: product.reviewCount,
                },
              }
            : {}),
        }}
      />
      <AppBreadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Sản phẩm", href: "/products" },
          { label: product.name || "Chi tiết sản phẩm" },
        ]}
      />
      {orderingDisabledReason ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {orderingDisabledReason} Bạn vẫn có thể xem thông tin sản phẩm, nhưng
          chưa thể thêm món mới vào giỏ hàng.
        </div>
      ) : null}

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-start">
        <ProductImageGallery
          images={product.images}
          productName={product.name}
        />

        <div className="space-y-5">
          <Card>
            <CardHeader className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge tone={isAvailable ? "success" : "neutral"}>
                  {isAvailable ? "Còn hàng" : "Hết hàng"}
                </StatusBadge>
                <span className="inline-flex h-6 items-center rounded-full border bg-accent px-2.5 text-xs font-medium text-accent-foreground">
                  {product.category.name}
                </span>
              </div>
              <div className="space-y-3">
                <CardTitle className="text-2xl font-semibold leading-tight sm:text-3xl">
                  {product.name}
                </CardTitle>
                <div className="text-3xl font-semibold tracking-normal text-primary sm:text-4xl">
                  {formatPrice(product.price)}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="size-4 fill-amber-400 text-amber-500" />
                  {product.reviewCount
                    ? `${Number(product.averageRating ?? 0).toFixed(1)} / 5 từ ${product.reviewCount} đánh giá`
                    : "Chưa có đánh giá"}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {!isAvailable ? (
                <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive">
                  Sản phẩm hiện đã hết hàng
                </div>
              ) : null}

              <div className="space-y-2">
                <h2 className="text-sm font-semibold text-foreground">
                  Mô tả sản phẩm
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  {product.description ??
                    "Sản phẩm này chưa có mô tả chi tiết."}
                </p>
              </div>

              <div className="grid gap-3 rounded-lg border bg-muted/40 p-4 text-sm sm:grid-cols-2">
                <InfoRow label="Danh mục" value={product.category.name} />
                <InfoRow
                  label="Tồn kho"
                  value={`${product.stock.toLocaleString("vi-VN")} sản phẩm`}
                />
                <InfoRow
                  label="Trạng thái"
                  value={isAvailable ? "Đang bán" : "Hết hàng"}
                />
                <InfoRow label="Mã sản phẩm" value={product.slug} />
              </div>
            </CardContent>
          </Card>

          <ProductPurchaseCard
            cartItem={cartItem}
            key={`${product.id}:${cartItem?.id ?? "new"}:${cartItem?.quantity ?? 0}`}
            orderingDisabledReason={orderingDisabledReason}
            product={product}
          />
          {canUseFavorites ? (
            <ProductFavoriteButton
              initialIsFavorite={favorites.productIds.includes(product.id)}
              product={product}
            />
          ) : null}
        </div>
      </section>

      {relatedProducts.length ? (
        <RelatedProducts products={relatedProducts} />
      ) : null}

      <ProductReviews product={product} />
    </div>
  );
}

function ProductReviews({ product }: { product: Product }) {
  const reviews = product.reviews ?? [];

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Star className="size-5 fill-amber-400 text-amber-500" />
        <h2 className="text-xl font-semibold tracking-normal">Đánh giá</h2>
        <span className="text-sm text-muted-foreground">
          {product.reviewCount ?? 0} lượt
        </span>
      </div>
      {reviews.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {reviews.map((review) => (
            <article className="rounded-lg border bg-card p-4" key={review.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{review.customer.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(review.createdAt).toLocaleDateString("vi-VN")}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-amber-600">
                  <Star className="size-4 fill-amber-400 text-amber-500" />
                  {review.rating}/5
                </div>
              </div>
              {review.comment ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {review.comment}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border p-4 text-sm text-muted-foreground sm:p-6">
          Sản phẩm chưa có đánh giá.
        </div>
      )}
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-medium text-foreground">{value}</div>
    </div>
  );
}

function RelatedProducts({ products }: { products: Product[] }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Tag className="size-5 text-primary" />
        <h2 className="text-xl font-semibold tracking-normal">
          Sản phẩm liên quan
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const imageUrl = product.images?.[0]?.imageUrl;
          return (
            <Link
              className="group overflow-hidden rounded-xl border bg-card shadow-sm shadow-stone-950/5 transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md"
              href={`/products/${product.slug}`}
              key={product.id}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted/70">
                {imageUrl ? (
                  <Image
                    alt={product.name}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={imageUrl}
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                    Chưa có hình ảnh
                  </div>
                )}
              </div>
              <div className="space-y-2 p-4">
                <div className="line-clamp-1 font-medium transition-colors group-hover:text-primary">
                  {product.name}
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    {product.category.name}
                  </span>
                  <span className="font-semibold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ProductNotFound() {
  return (
    <ProductState
      description="Sản phẩm có thể đã ngừng bán hoặc đường dẫn không còn hợp lệ."
      title="Không tìm thấy sản phẩm"
    />
  );
}

function ProductError() {
  return (
    <ProductState
      description="Không thể tải thông tin sản phẩm từ API. Vui lòng thử lại sau."
      title="Không thể tải sản phẩm"
    />
  );
}

function ProductState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent text-primary">
        <PackageCheck className="size-7" />
      </div>
      <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      <Link className={cn(buttonVariants(), "mt-6")} href="/products">
        <ArrowLeft className="size-4" />
        Quay lại sản phẩm
      </Link>
    </div>
  );
}



