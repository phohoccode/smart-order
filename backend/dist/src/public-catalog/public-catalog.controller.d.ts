import { PublicCatalogService } from './public-catalog.service';
export declare class PublicCatalogController {
    private readonly publicCatalogService;
    constructor(publicCatalogService: PublicCatalogService);
    findProducts(query: {
        search?: string;
        categoryId?: string;
        page?: string;
        limit?: string;
        sort?: string;
    }): Promise<{
        items: ({
            category: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                isActive: boolean;
                slug: string;
            };
            images: {
                id: string;
                createdAt: Date;
                productId: string;
                imageUrl: string;
                alt: string | null;
                sortOrder: number;
            }[];
        } & {
            id: string;
            name: string;
            status: import("@prisma/client").$Enums.ProductStatus;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            description: string | null;
            slug: string;
            price: import("@prisma/client-runtime-utils").Decimal;
            stock: number;
            isFeatured: boolean;
            categoryId: string;
        })[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    findProductBySlug(slug: string): Promise<{
        category: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            description: string | null;
            isActive: boolean;
            slug: string;
        };
        images: {
            id: string;
            createdAt: Date;
            productId: string;
            imageUrl: string;
            alt: string | null;
            sortOrder: number;
        }[];
    } & {
        id: string;
        name: string;
        status: import("@prisma/client").$Enums.ProductStatus;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        slug: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    findCategories(): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        isActive: boolean;
        slug: string;
    }[]>;
}
