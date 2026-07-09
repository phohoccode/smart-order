import { getFavorites } from "@/features/favorites/api";
import { FavoritesClient } from "@/features/favorites/favorites-client";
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
    <FavoritesClient
      key={`${favorites.meta.page}:${favorites.meta.limit}:${favorites.meta.total}`}
      initialFavorites={favorites}
    />
  );
}
