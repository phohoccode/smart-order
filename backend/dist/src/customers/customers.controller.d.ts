import type { AuthUser } from '../common/types/auth-user';
import { CustomersService } from './customers.service';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
export declare class CustomersController {
    private readonly customersService;
    constructor(customersService: CustomersService);
    findMe(user: AuthUser): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
    updateMe(user: AuthUser, dto: UpdateCustomerDto): Promise<{
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
    findAll(vip?: string): import("@prisma/client").Prisma.PrismaPromise<({
        customerProfile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            note: string | null;
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
            totalSpent: import("@prisma/client-runtime-utils").Decimal;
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
                deliveryFee: import("@prisma/client-runtime-utils").Decimal;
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
}
