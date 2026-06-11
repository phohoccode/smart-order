import { OrderStatus, Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma/prisma.service';
import { PromotionsService } from '../promotions/promotions.service';
import { SettingsService } from '../settings/settings.service';
import { CancelOrderItemDto } from './dto/cancel-order-item.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
export declare class OrdersService {
    private readonly prisma;
    private readonly promotionsService;
    private readonly mail;
    private readonly auditLogs;
    private readonly settingsService;
    constructor(prisma: PrismaService, promotionsService: PromotionsService, mail: MailService, auditLogs: AuditLogsService, settingsService: SettingsService);
    create(customerId: string, dto: CreateOrderDto): Promise<{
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    findMy(customerId: string): Prisma.PrismaPromise<({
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    })[]>;
    findMyOne(customerId: string, id: string): Promise<{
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    findAll(status?: OrderStatus): Prisma.PrismaPromise<({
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    updateStatus(id: string, actorId: string, dto: UpdateOrderStatusDto): Promise<{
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    cancel(id: string, actorId: string, dto: CancelOrderDto, customerId?: string): Promise<{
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    cancelItem(orderId: string, itemId: string, actorId: string, dto: CancelOrderItemDto): Promise<{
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
                price: Prisma.Decimal;
                stock: number;
                isFeatured: boolean;
                categoryId: string;
            };
        } & {
            id: string;
            status: import("@prisma/client").$Enums.OrderItemStatus;
            createdAt: Date;
            updatedAt: Date;
            price: Prisma.Decimal;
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
            amount: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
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
        subtotalAmount: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        totalAmount: Prisma.Decimal;
        cashReceived: Prisma.Decimal | null;
        changeAmount: Prisma.Decimal | null;
        cancelledAt: Date | null;
    }>;
    private generateOrderCode;
}
