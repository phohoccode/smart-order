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
  deliveryFee: Prisma.Decimal;
  isActive: boolean;
  deletedAt: Date | null;
};

@Injectable()
export class DeliveryZonesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
  ) {}

  findAll(active?: string) {
    const isActive =
      active === undefined || active === '' ? undefined : active === 'true';

    return this.prisma.deliveryZone.findMany({
      where: { deletedAt: null, isActive },
      orderBy: { createdAt: 'desc' },
    });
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
      deliveryFee: Number(zone.deliveryFee),
      isActive: zone.isActive,
      deletedAt: zone.deletedAt?.toISOString() ?? null,
    };
  }
}
