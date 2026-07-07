export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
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
  status: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK' | 'DELETED';
  stock: number;
  isFeatured: boolean;
  categoryId: string;
  category: Category;
  images: ProductImage[];
  averageRating?: number;
  reviewCount?: number;
  reviews?: ProductReview[];
};

export type ProductReview = {
  id: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  customer: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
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

export type CartItem = {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  price: string;
  product: Product;
};

export type Cart = {
  id: string | null;
  customerId: string | null;
  sessionId: string | null;
  items: CartItem[];
  subtotal: number;
  itemCount: number;
};
