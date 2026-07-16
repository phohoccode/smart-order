import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';

type DeliveryZoneSnapshotInput = {
  id: string;
  name: string;
  description: string | null;
  deliveryFee: Prisma.Decimal | null;
  isActive: boolean;
  centerAddress: string | null;
  latitude: Prisma.Decimal | null;
  longitude: Prisma.Decimal | null;
  radiusKm: Prisma.Decimal | null;
  deletedAt: Date | null;
};

type FindDeliveryZonesQuery = {
  active?: string;
  page?: number | string;
  limit?: number | string;
};

@Injectable()
export class DeliveryZonesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
  ) {}

  async findAll(query: FindDeliveryZonesQuery = {}) {
    const hasPagination = query.page !== undefined || query.limit !== undefined;
    const isActive =
      query.active === undefined || query.active === ''
        ? hasPagination
          ? undefined
          : true
        : query.active === 'true';

    const where: Prisma.DeliveryZoneWhereInput = {
      deletedAt: null,
      isActive,
    };

    if (!hasPagination) {
      return this.prisma.deliveryZone.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
    }

    const requestedPage = Math.max(1, Number(query.page ?? 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(query.limit ?? 10) || 10));
    const total = await this.prisma.deliveryZone.count({ where });
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(requestedPage, totalPages);
    const skip = (page - 1) * limit;

    const items = await this.prisma.deliveryZone.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    return {
      items,
      page,
      limit,
      total,
      totalPages,
    };
  }

  async findOne(id: string) {
    const zone = await this.prisma.deliveryZone.findFirst({
      where: { id, deletedAt: null },
    });

    if (!zone) {
      throw new NotFoundException('Delivery zone not found.');
    }

    return zone;
  }

  async create(dto: CreateDeliveryZoneDto, actorId?: string) {
    const zone = await this.prisma.deliveryZone.create({
      data: {
        name: dto.name,
        description: dto.description,
        deliveryFee: dto.deliveryFee,
        isActive: dto.isActive ?? true,
        centerAddress: dto.centerAddress,
        latitude: dto.latitude,
        longitude: dto.longitude,
        radiusKm: dto.radiusKm,
      },
    });

    await this.auditLogs.record({
      actorId,
      action: 'DELIVERY_ZONE_CREATED',
      entity: 'DeliveryZone',
      entityId: zone.id,
      newValue: this.snapshot(zone),
    });

    return zone;
  }

  async update(id: string, dto: UpdateDeliveryZoneDto, actorId?: string) {
    const before = await this.findOne(id);

    const zone = await this.prisma.deliveryZone.update({
      where: { id },
      data: dto,
    });

    await this.auditLogs.record({
      actorId,
      action: 'DELIVERY_ZONE_UPDATED',
      entity: 'DeliveryZone',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(zone),
    });

    return zone;
  }

  async remove(id: string, actorId?: string) {
    const before = await this.findOne(id);

    const zone = await this.prisma.deliveryZone.update({
      where: { id },
      data: { isActive: false, deletedAt: new Date() },
    });

    await this.auditLogs.record({
      actorId,
      action: 'DELIVERY_ZONE_DELETED',
      entity: 'DeliveryZone',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(zone),
    });

    return zone;
  }

  async updateStatus(
    id: string,
    dto: UpdateDeliveryZoneStatusDto,
    actorId?: string,
  ) {
    const before = await this.findOne(id);

    const zone = await this.prisma.deliveryZone.update({
      where: { id },
      data: { isActive: dto.isActive },
    });

    await this.auditLogs.record({
      actorId,
      action: 'DELIVERY_ZONE_STATUS_UPDATED',
      entity: 'DeliveryZone',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(zone),
    });

    return zone;
  }

  private snapshot(zone: DeliveryZoneSnapshotInput) {
    return {
      id: zone.id,
      name: zone.name,
      description: zone.description,
      deliveryFee: zone.deliveryFee === null ? null : Number(zone.deliveryFee),
      isActive: zone.isActive,
      centerAddress: zone.centerAddress,
      latitude: zone.latitude ? Number(zone.latitude) : null,
      longitude: zone.longitude ? Number(zone.longitude) : null,
      radiusKm: zone.radiusKm ? Number(zone.radiusKm) : null,
      deletedAt: zone.deletedAt?.toISOString() ?? null,
    };
  }
}
