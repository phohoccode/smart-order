import type { AuthUser } from '../common/types/auth-user';
import { DeliveryZonesService } from './delivery-zones.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';
export declare class DeliveryZonesController {
    private readonly deliveryZonesService;
    constructor(deliveryZonesService: DeliveryZonesService);
    findAll(active?: string, page?: string, limit?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }[] | {
        items: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            description: string | null;
            deliveryFee: import("@prisma/client-runtime-utils").Decimal;
            isActive: boolean;
        }[];
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    create(user: AuthUser, dto: CreateDeliveryZoneDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    update(user: AuthUser, id: string, dto: UpdateDeliveryZoneDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    remove(user: AuthUser, id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    updateStatus(user: AuthUser, id: string, dto: UpdateDeliveryZoneStatusDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
}
