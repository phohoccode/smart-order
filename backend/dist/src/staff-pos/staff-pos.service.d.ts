import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';
export declare class StaffPosService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findProducts(query: {
        search?: string;
        categoryId?: string;
    }): Promise<{
        categories: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            description: string | null;
            isActive: boolean;
            slug: string;
        }[];
        products: ({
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
    }>;
    createOrder(staffId: string, dto: CreatePosOrderDto): Promise<{
        items: {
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
        }[];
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
