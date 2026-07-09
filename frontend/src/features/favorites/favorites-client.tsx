"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { AppBreadcrumb } from "@/components/shared/app-breadcrumb";
import { CustomerPagination } from "@/components/shared/customer-pagination";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { ProductCard } from "@/features/shop/product-card";
import type { Product } from "@/features/shop/types";
import type { FavoriteItem, PaginatedFavorites } from "./api";
import { useFavoriteProducts } from "./use-favorite-products";

type RemovedFavorite = {
  index: number;
  item: FavoriteItem;
};

function getTotalPages(total: number, limit: number) {
  return Math.max(1, Math.ceil(total / limit));
}

export function FavoritesClient({
  initialFavorites,
}: {
  initialFavorites: PaginatedFavorites;
}) {
  const [favoriteItems, setFavoriteItems] = useState(initialFavorites.items);
  const [meta, setMeta] = useState(initialFavorites.meta);
  const removedFavoritesRef = useRef<Record<string, RemovedFavorite>>({});
  const { busyFavoriteIds, favoriteProductIds, toggleFavorite } =
    useFavoriteProducts({
      initialFavoriteProductIds: initialFavorites.items.map(
        (item) => item.product.id,
      ),
      onOptimisticChange(product, isFavorite) {
        if (isFavorite) return;

        setFavoriteItems((current) => {
          const index = current.findIndex(
            (item) => item.product.id === product.id,
          );
          if (index >= 0) {
            removedFavoritesRef.current[product.id] = {
              index,
              item: current[index],
            };
          }

          return current.filter((item) => item.product.id !== product.id);
        });
        setMeta((current) => {
          const total = Math.max(0, current.total - 1);

          return {
            ...current,
            total,
            totalPages: getTotalPages(total, current.limit),
          };
        });
      },
      onRollback(product, isFavorite) {
        if (!isFavorite) return;

        const removed = removedFavoritesRef.current[product.id];
        if (!removed) return;

        setFavoriteItems((current) => {
          if (current.some((item) => item.product.id === product.id)) {
            return current;
          }

          const next = [...current];
          next.splice(Math.min(removed.index, next.length), 0, removed.item);
          return next;
        });
        setMeta((current) => {
          const total = current.total + 1;

          return {
            ...current,
            total,
            totalPages: getTotalPages(total, current.limit),
          };
        });
        delete removedFavoritesRef.current[product.id];
      },
    });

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
      {favoriteItems.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteItems.map((item) => (
            <ProductCard
              isFavorite={Boolean(favoriteProductIds[item.product.id])}
              isFavoriteBusy={Boolean(busyFavoriteIds[item.product.id])}
              key={item.id}
              onToggleFavorite={(product: Product) => toggleFavorite(product)}
              primaryAction="favorite"
              product={item.product}
            />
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
        limit={meta.limit}
        limitOptions={[12, 24, 48]}
        page={meta.page}
        total={meta.total}
        totalPages={meta.totalPages}
      />
    </div>
  );
}
