export type AiRecommendedProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  status: 'ACTIVE' | 'INACTIVE' | 'OUT_OF_STOCK' | 'DELETED';
  categoryName: string;
  imageUrl: string | null;
  reason: string;
};

export type AiRecommendationResponse = {
  reply: string;
  products: AiRecommendedProduct[];
};

export type AiBudget =
  | 'ALL'
  | 'UNDER_30000'
  | 'UNDER_50000'
  | 'UNDER_100000';

export type AiFoodType = 'ALL' | 'DRINK' | 'SNACK' | 'COFFEE' | 'TEA';

export type AiRecommendationRequest = {
  message: string;
  budget?: AiBudget;
  foodType?: AiFoodType;
  peopleCount?: number;
};
