import { DeliveryZonesService } from './delivery-zones.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';
export declare class DeliveryZonesController {
    private readonly deliveryZonesService;
    constructor(deliveryZonesService: DeliveryZonesService);
    findAll(active?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }[]>;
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
    create(dto: CreateDeliveryZoneDto): import("@prisma/client").Prisma.Prisma__DeliveryZoneClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, dto: UpdateDeliveryZoneDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: import("@prisma/client-runtime-utils").Decimal;
        isActive: boolean;
    }>;
    updateStatus(id: string, dto: UpdateDeliveryZoneStatusDto): Promise<{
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
