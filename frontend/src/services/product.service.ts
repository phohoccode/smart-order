import { getPublicProduct, getPublicProducts } from '@/features/shop/api';
import type { PaginatedProduct, Product } from './types';

export type ProductQuery = {
  search?: string;
  categoryId?: string;
  page?: string;
  limit?: string;
  sort?: string;
};

export function getProducts(query?: ProductQuery): Promise<PaginatedProduct> {
  return getPublicProducts(query);
}

export function getProductBySlug(slug: string): Promise<Product> {
  return getPublicProduct(slug);
}