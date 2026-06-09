import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
type CartOwner = {
    customerId?: string;
    sessionId?: string;
};
export declare class CartsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCart(owner: CartOwner): Promise<{
        subtotal: number;
        itemCount: number;
        items: ({
            product: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
            productId: string;
            cartId: string;
            quantity: number;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string | null;
        sessionId: string | null;
    }>;
    addItem(owner: CartOwner, dto: AddCartItemDto): Promise<{
        subtotal: number;
        itemCount: number;
        items: ({
            product: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
            productId: string;
            cartId: string;
            quantity: number;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string | null;
        sessionId: string | null;
    }>;
    updateItem(owner: CartOwner, itemId: string, dto: UpdateCartItemDto): Promise<{
        subtotal: number;
        itemCount: number;
        items: ({
            product: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
            productId: string;
            cartId: string;
            quantity: number;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string | null;
        sessionId: string | null;
    }>;
    removeItem(owner: CartOwner, itemId: string): Promise<{
        subtotal: number;
        itemCount: number;
        items: ({
            product: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
            productId: string;
            cartId: string;
            quantity: number;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string | null;
        sessionId: string | null;
    }>;
    clear(owner: CartOwner): Promise<{
        subtotal: number;
        itemCount: number;
        items: ({
            product: {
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
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
            productId: string;
            cartId: string;
            quantity: number;
        })[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string | null;
        sessionId: string | null;
    }>;
    private getOrCreateCart;
    private mergeSessionCart;
    private getOrderableProduct;
    private ensureStock;
    private formatCart;
}
export {};
