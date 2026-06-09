import type { AuthUser } from '../common/types/auth-user';
import { AddressesService } from './addresses.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
export declare class AddressesController {
    private readonly addressesService;
    constructor(addressesService: AddressesService);
    findMy(user: AuthUser): import("@prisma/client").Prisma.PrismaPromise<({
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
    create(user: AuthUser, dto: CreateAddressDto): Promise<{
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
    update(user: AuthUser, id: string, dto: UpdateAddressDto): Promise<{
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
    remove(user: AuthUser, id: string): Promise<{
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
    setDefault(user: AuthUser, id: string): Promise<{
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
}
