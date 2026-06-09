import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';

@Injectable()
export class DeliveryZonesService {
  constructor(private readonly prisma: PrismaService) {}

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

  create(dto: CreateDeliveryZoneDto) {
    return this.prisma.deliveryZone.create({
      data: {
        name: dto.name,
        description: dto.description,
        deliveryFee: dto.deliveryFee,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateDeliveryZoneDto) {
    await this.findOne(id);

    return this.prisma.deliveryZone.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.deliveryZone.update({
      where: { id },
      data: { isActive: false, deletedAt: new Date() },
    });
  }

  async updateStatus(id: string, dto: UpdateDeliveryZoneStatusDto) {
    await this.findOne(id);

    return this.prisma.deliveryZone.update({
      where: { id },
      data: { isActive: dto.isActive },
    });
  }
}
