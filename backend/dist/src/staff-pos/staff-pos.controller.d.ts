import type { AuthUser } from '../common/types/auth-user';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';
import { StaffPosService } from './staff-pos.service';
export declare class StaffPosController {
    private readonly staffPosService;
    constructor(staffPosService: StaffPosService);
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
            price: import("@prisma/client-runtime-utils").Decimal;
            stock: number;
            isFeatured: boolean;
            categoryId: string;
        })[];
    }>;
    createOrder(user: AuthUser, dto: CreatePosOrderDto): Promise<{
        items: {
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
        }[];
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
