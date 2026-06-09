import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
export declare class AddressesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findMy(customerId: string): import("@prisma/client").Prisma.PrismaPromise<({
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
    })[]>;
    create(customerId: string, dto: CreateAddressDto): Promise<{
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
    }>;
    update(customerId: string, id: string, dto: UpdateAddressDto): Promise<{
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
    }>;
    remove(customerId: string, id: string): Promise<{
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
    }>;
    setDefault(customerId: string, id: string): Promise<{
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
    }>;
    private findOwnedAddress;
    private ensureActiveZone;
}
