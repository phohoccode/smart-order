import { getPublicCategories } from '@/features/shop/api';
import type { Category } from './types';

export function getCategories(): Promise<Category[]> {
  return getPublicCategories();
}