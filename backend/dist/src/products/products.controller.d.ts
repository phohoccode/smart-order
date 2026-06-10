import type { AuthUser } from '../common/types/auth-user';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(query: QueryProductsDto): Promise<{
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
    findOne(id: string): Promise<{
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
    create(user: AuthUser, dto: CreateProductDto): Promise<{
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
    update(user: AuthUser, id: string, dto: UpdateProductDto): Promise<{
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
    updateStatus(user: AuthUser, id: string, dto: UpdateProductStatusDto): Promise<{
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
    remove(user: AuthUser, id: string): Promise<{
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
}
