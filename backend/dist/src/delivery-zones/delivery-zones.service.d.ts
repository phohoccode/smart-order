import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';
export declare class DeliveryZonesService {
    private readonly prisma;
    private readonly auditLogs;
    constructor(prisma: PrismaService, auditLogs: AuditLogsService);
    findAll(active?: string): Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
        description: string | null;
        deliveryFee: Prisma.Decimal;
        isActive: boolean;
    }[]>;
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
