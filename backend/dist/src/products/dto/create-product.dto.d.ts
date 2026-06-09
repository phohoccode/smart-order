import { ProductStatus } from '@prisma/client';
export declare class CreateProductDto {
    name: string;
    slug?: string;
    description?: string;
    price: number;
    stock: number;
    categoryId: string;
    status?: ProductStatus;
    isFeatured?: boolean;
    imageUrl?: string;
}
