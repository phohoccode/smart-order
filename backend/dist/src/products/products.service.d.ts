import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private readonly prisma;
    private readonly auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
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
    create(dto: CreateProductDto, actorId?: string): Promise<{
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
    update(id: string, dto: UpdateProductDto, actorId?: string): Promise<{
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
    updateStatus(id: string, dto: UpdateProductStatusDto, actorId?: string): Promise<{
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
    remove(id: string, actorId?: string): Promise<{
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
    private snapshot;
    private ensureCategoryExists;
    private ensureSlugAvailable;
}
