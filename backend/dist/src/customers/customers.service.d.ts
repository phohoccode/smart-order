import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
export declare class CustomersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(vip?: string): Prisma.PrismaPromise<({
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    })[]>;
    findOne(id: string): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findMe(customerId: string): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    update(id: string, dto: UpdateCustomerDto): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updateMe(customerId: string, dto: UpdateCustomerDto): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    updateVip(id: string, dto: UpdateCustomerVipDto): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: Prisma.Decimal;
            totalOrders: number;
        } | null;
        addresses: ({
            deliveryZone: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                deletedAt: Date | null;
                description: string | null;
                deliveryFee: Prisma.Decimal;
                isActive: boolean;
            };
        } & {
            id: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            note: string | null;
            customerId: string;
            receiverName: string;
            addressLine: string;
            isDefault: boolean;
            deliveryZoneId: string;
        })[];
        _count: {
            orders: number;
        };
    } & {
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        passwordHash: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        status: import("@prisma/client").$Enums.UserStatus;
        isVip: boolean;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }>;
    findOrders(id: string): Promise<({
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
    private ensureUniqueContact;
}
