import { ProductClient } from '@/features/shop/products-client';
import { getCurrentCart } from '@/services/cart.service';
import { getCategories } from '@/services/category.service';
import { getProducts } from '@/services/product.service';
import { getPublicSettings } from '@/features/settings/api';
import { getAuthSession } from '@/lib/auth';

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const session = await getAuthSession();
  const [categories, products, cart, settings] = await Promise.all([
    getCategories(),
    getProducts(params),
    getCurrentCart(),
    getPublicSettings().catch(() => null),
  ]);

  return (
    <ProductClient
      aiEnabled={settings?.aiRecommendationEnabled ?? true}
      categories={categories}
      initialCart={cart}
      initialCategoryId={params.categoryId ?? ''}
      initialLimit={params.limit ?? String(products.meta.limit)}
      initialProduct={products}
      initialSearch={params.search ?? ''}
      initialSort={params.sort ?? 'featured'}
      userName={session?.user.name ?? undefined}
    />
  );
}



