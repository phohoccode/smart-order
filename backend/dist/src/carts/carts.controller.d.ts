import type { AuthUser } from '../common/types/auth-user';
import { CartsService } from './carts.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
type RequestWithUser = {
    user?: AuthUser | null;
};
export declare class CartsController {
    private readonly cartsService;
    constructor(cartsService: CartsService);
    getCart(request: RequestWithUser, sessionId?: string): Promise<{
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
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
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
    addItem(request: RequestWithUser, sessionId: string | undefined, dto: AddCartItemDto): Promise<{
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
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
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
    updateItem(request: RequestWithUser, sessionId: string | undefined, id: string, dto: UpdateCartItemDto): Promise<{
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
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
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
    removeItem(request: RequestWithUser, sessionId: string | undefined, id: string): Promise<{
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
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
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
    clear(request: RequestWithUser, sessionId?: string): Promise<{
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
                price: import("@prisma/client-runtime-utils").Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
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
}
export {};
