import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
            price: Prisma.Decimal;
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
        price: Prisma.Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    create(dto: CreateProductDto): Promise<{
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
        price: Prisma.Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    update(id: string, dto: UpdateProductDto): Promise<{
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
        price: Prisma.Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    updateStatus(id: string, dto: UpdateProductStatusDto): Promise<{
        id: string;
        name: string;
        status: import("@prisma/client").$Enums.ProductStatus;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        slug: string;
        price: Prisma.Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        status: import("@prisma/client").$Enums.ProductStatus;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        slug: string;
        price: Prisma.Decimal;
        stock: number;
        isFeatured: boolean;
        categoryId: string;
    }>;
    private ensureCategoryExists;
    private ensureSlugAvailable;
}
