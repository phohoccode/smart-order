import Link from "next/link";
import { Heart } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getFavorites } from "@/features/favorites/api";
import { ProductCard } from "@/features/shop/product-card";
import { requireCustomerSession } from "@/lib/server-route-guards";

export default async function FavoritesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireCustomerSession("/favorites");
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const limit = Number(params.limit ?? 12) || 12;
  const favorites = await getFavorites(page, limit);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <AppBreadcrumb
        items={[{ label: "Trang chủ", href: "/" }, { label: "Yêu thích" }]}
      />
      <PageHeader
        description="Danh sách sản phẩm bạn đã lưu để xem lại nhanh."
        icon={Heart}
        title="Sản phẩm yêu thích"
      />
      {favorites.items.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.items.map((item) => (
            <ProductCard key={item.id} product={item.product} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center">
          <h2 className="font-semibold text-foreground">
            Chưa có sản phẩm yêu thích
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Nhấn biểu tượng tim ở danh sách sản phẩm để lưu món bạn quan tâm.
          </p>
          <Link
            className={buttonVariants({
              className: "mt-5",
              variant: "outline",
            })}
            href="/products"
          >
            Xem sản phẩm
          </Link>
        </div>
      )}
      <CustomerPagination
        itemLabel="sản phẩm"
        limit={favorites.meta.limit}
        limitOptions={[12, 24, 48]}
        page={favorites.meta.page}
        total={favorites.meta.total}
        totalPages={favorites.meta.totalPages}
      />
    </div>
  );
}
