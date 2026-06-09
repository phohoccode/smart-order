import { ProductStatus } from '@prisma/client';
export declare class QueryProductsDto {
    search?: string;
    categoryId?: string;
    status?: ProductStatus;
    page?: number;
    limit?: number;
    sortBy?: 'name' | 'price' | 'stock' | 'createdAt';
    sortOrder?: 'asc' | 'desc';
}
