export type ProductStatus = 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK' | 'DELETED';

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  _count?: { products: number };
};

export type PaginatedCategory = {
  items: Category[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type ProductImage = {
  id: string;
  imageUrl: string;
  alt: string | null;
  sortOrder: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  stock: number;
  status: ProductStatus;
  isFeatured: boolean;
  categoryId: string;
  category: Category;
  images: ProductImage[];
  createdAt: string;
};

export type PaginatedProduct = {
  items: Product[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
