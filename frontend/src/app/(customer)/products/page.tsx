import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/shared/page-header';
import { ProductCard } from '@/features/shop/product-card';
import { getPublicCategories, getPublicProducts } from '@/features/shop/api';
import { getAuthSession } from '@/lib/auth';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const session = await getAuthSession();
  const [categories, products] = await Promise.all([
    getPublicCategories(),
    getPublicProducts(params),
  ]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        description={session?.user.name ? `Signed in as ${session.user.name}` : 'Browse products and add items to your cart.'}
        title="Products"
      />
      <form className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_240px_auto]">
        <Input defaultValue={params.search ?? ''} name="search" placeholder="Search products" />
        <select className="h-10 rounded-md border bg-background px-3 text-sm" defaultValue={params.categoryId ?? ''} name="categoryId">
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <Button type="submit">Filter</Button>
      </form>
      {products.items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="rounded-lg border p-10 text-center text-sm text-muted-foreground">No products found.</div>
      )}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Page {products.meta.page} of {Math.max(products.meta.totalPages, 1)} - {products.meta.total} products</span>
      </div>
    </div>
  );
}