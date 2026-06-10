export type AiRecommendedProduct = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    price: number;
    stock: number;
    categoryName: string;
    imageUrl: string | null;
    reason: string;
};
export type AiRecommendationResponse = {
    reply: string;
    products: AiRecommendedProduct[];
};
