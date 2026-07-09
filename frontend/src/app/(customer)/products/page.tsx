import { ProductClient } from "@/features/shop/products-client";
import type { Metadata } from "next";
import { getCurrentCart } from "@/services/cart.service";
import { getCategories } from "@/services/category.service";
import { getProducts } from "@/services/product.service";
import { getPublicSettings } from "@/features/settings/api";
import { getFavoriteProductIds } from "@/features/favorites/api";
import { getOrderingDisabledReason } from "@/features/settings/settings-ui";
import { getAuthSession } from "@/lib/auth";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  canonical: "/products",
  description: "Khám phá danh sách món ăn, đồ uống và sản phẩm đang được bán.",
  title: "Sản phẩm",
});
export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const session = await getAuthSession();
  const [categories, products, cart, settings, favorites] = await Promise.all([
    getCategories(),
    getProducts(params),
    getCurrentCart(),
    getPublicSettings().catch(() => null),
    session
      ? getFavoriteProductIds().catch(() => ({ productIds: [] }))
      : Promise.resolve({ productIds: [] }),
  ]);

  return (
    <ProductClient
      aiEnabled={settings?.aiRecommendationEnabled ?? true}
      categories={categories}
      initialCart={cart}
      initialCategoryId={params.categoryId ?? ""}
      initialLimit={params.limit ?? String(products.meta.limit)}
      initialFavoriteProductIds={favorites.productIds}
      initialProduct={products}
      initialSearch={params.search ?? ""}
      initialSort={params.sort ?? "featured"}
      orderingDisabledReason={getOrderingDisabledReason(settings)}
      userName={session?.user.name ?? undefined}
    />
  );
}
