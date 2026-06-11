import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';
type FindDeliveryZonesQuery = {
    active?: string;
    page?: string;
    limit?: string;
};
export declare class DeliveryZonesService {
    private readonly prisma;
    private readonly auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
    findAll(query?: FindDeliveryZonesQuery): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }[] | {
        items: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            deletedAt: Date | null;
            description: string | null;
            deliveryFee: Prisma.Decimal;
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
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }>;
    create(dto: CreateDeliveryZoneDto, actorId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }>;
    update(id: string, dto: UpdateDeliveryZoneDto, actorId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }>;
    remove(id: string, actorId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }>;
    updateStatus(id: string, dto: UpdateDeliveryZoneStatusDto, actorId?: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }>;
    private snapshot;
}
export {};
