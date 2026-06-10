import { OrderStatus } from '@prisma/client';
import type { AuthUser } from '../common/types/auth-user';
import { CancelOrderItemDto } from './dto/cancel-order-item.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(user: AuthUser, dto: CreateOrderDto): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
    findMy(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<({
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    })[]>;
    findMyOne(user: AuthUser, id: string): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
    cancel(user: AuthUser, id: string, dto: CancelOrderDto): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
    findAll(status?: OrderStatus): import("@prisma/client").Prisma.PrismaPromise<({
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
    updateStatus(user: AuthUser, id: string, dto: UpdateOrderStatusDto): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
    cancelItem(user: AuthUser, id: string, itemId: string, dto: CancelOrderItemDto): Promise<{
        customer: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        items: ({
            product: {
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
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: import("@prisma/client-runtime-utils").Decimal;
            productId: string;
            quantity: number;
            cancelledAt: Date | null;
            orderId: string;
            productName: string;
            cancelReason: string | null;
        })[];
        staff: {
            id: string;
            name: string;
            email: string | null;
            phone: string | null;
        } | null;
        payments: {
            id: string;
            status: import("@prisma/client").$Enums.PaymentStatus;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            provider: string | null;
            method: import("@prisma/client").$Enums.PaymentMethod;
            amount: import("@prisma/client-runtime-utils").Decimal;
            qrCodeUrl: string | null;
            checkoutUrl: string | null;
            transactionId: string | null;
            providerRef: string | null;
            paidAt: Date | null;
        }[];
        histories: {
            id: string;
            createdAt: Date;
            note: string | null;
            orderId: string;
            actorId: string | null;
            action: string;
            oldStatus: string | null;
            newStatus: string | null;
        }[];
    } & {
        id: string;
        status: import("@prisma/client").$Enums.OrderStatus;
        createdAt: Date;
        updatedAt: Date;
        note: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        customerId: string | null;
        receiverName: string | null;
        orderCode: string;
        orderType: import("@prisma/client").$Enums.OrderType;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod | null;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        staffId: string | null;
        deliveryAddressId: string | null;
        customerName: string | null;
        customerPhone: string | null;
        receiverPhone: string | null;
        deliveryAddressText: string | null;
        deliveryZoneName: string | null;
        subtotalAmount: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        totalAmount: import("@prisma/client-runtime-utils").Decimal;
        cashReceived: import("@prisma/client-runtime-utils").Decimal | null;
        changeAmount: import("@prisma/client-runtime-utils").Decimal | null;
        cancelledAt: Date | null;
    }>;
}
