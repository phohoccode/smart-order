import type { MetadataRoute } from "next";
import { getProducts } from "@/services/product.service";
import { absoluteUrl } from "@/lib/seo";

type SitemapEntry = MetadataRoute.Sitemap[number];

const staticRoutes: SitemapEntry[] = [
  {
    url: absoluteUrl("/"),
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 1,
  },
  {
    url: absoluteUrl("/products"),
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  },
  {
    url: absoluteUrl("/ai"),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const productRoutes: SitemapEntry[] = [];
    const limit = 50;
    let page = 1;
    let totalPages = 1;

    do {
      const products = await getProducts({
        limit: String(limit),
        page: String(page),
        sort: "newest",
      });

      totalPages = Math.max(products.meta.totalPages, 1);
      productRoutes.push(
        ...products.items
          .filter((product) => product.status === "ACTIVE")
          .map((product) => ({
            url: absoluteUrl(`/products/${product.slug}`),
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: product.isFeatured ? 0.85 : 0.75,
          })),
      );
      page += 1;
    } while (page <= totalPages);

    return [...staticRoutes, ...productRoutes];
  } catch {
    return staticRoutes;
  }
}
