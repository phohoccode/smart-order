import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DiscountType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ApplyPromotionDto } from './dto/apply-promotion.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';

@Injectable()
export class PromotionsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(active?: string) {
    const isActive =
      active === undefined || active === '' ? undefined : active === 'true';
    return this.prisma.promotion.findMany({
      where: { deletedAt: null, isActive },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const promotion = await this.prisma.promotion.findFirst({
      where: { id, deletedAt: null },
    });
    if (!promotion) throw new NotFoundException('Promotion not found.');
    return promotion;
  }

  async create(dto: CreatePromotionDto) {
    await this.ensureCodeAvailable(dto.code);
    this.ensureDateRange(dto.startDate, dto.endDate);

    return this.prisma.promotion.create({
      data: {
        code: dto.code.trim().toUpperCase(),
        name: dto.name,
        description: dto.description,
        discountType: dto.discountType,
        discountValue: dto.discountValue,
        minOrderValue: dto.minOrderValue,
        usageLimit: dto.usageLimit,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        isActive: dto.isActive ?? true,
        vipOnly: dto.vipOnly ?? false,
      },
    });
  }

  async update(id: string, dto: UpdatePromotionDto) {
    await this.findOne(id);
    if (dto.code) await this.ensureCodeAvailable(dto.code, id);
    if (dto.startDate && dto.endDate)
      this.ensureDateRange(dto.startDate, dto.endDate);

    return this.prisma.promotion.update({
      where: { id },
      data: {
        code: dto.code?.trim().toUpperCase(),
        name: dto.name,
        description: dto.description,
        discountType: dto.discountType,
        discountValue: dto.discountValue,
        minOrderValue: dto.minOrderValue,
        usageLimit: dto.usageLimit,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        isActive: dto.isActive,
        vipOnly: dto.vipOnly,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.promotion.update({
      where: { id },
      data: { isActive: false, deletedAt: new Date() },
    });
  }

  async apply(customerId: string, dto: ApplyPromotionDto) {
    const customer = await this.prisma.user.findUnique({
      where: { id: customerId },
    });
    if (!customer) throw new NotFoundException('Customer not found.');
    const result = await this.validatePromotion(
      dto.code,
      dto.orderAmount,
      customer.isVip,
    );
    return {
      promotion: result.promotion,
      discountAmount: result.discountAmount,
      finalAmount: Math.max(0, dto.orderAmount - result.discountAmount),
    };
  }

  async validatePromotion(code: string, orderAmount: number, isVip: boolean) {
    const promotion = await this.prisma.promotion.findFirst({
      where: { code: code.trim().toUpperCase(), deletedAt: null },
    });
    if (!promotion) throw new NotFoundException('Promotion not found.');

    const now = new Date();
    if (!promotion.isActive)
      throw new BadRequestException('Promotion is not active.');
    if (promotion.startDate > now || promotion.endDate < now)
      throw new BadRequestException('Promotion is not in valid date range.');
    if (
      promotion.usageLimit !== null &&
      promotion.usedCount >= promotion.usageLimit
    )
      throw new BadRequestException('Promotion usage limit reached.');
    if (promotion.vipOnly && !isVip)
      throw new BadRequestException(
        'Promotion is only available for VIP customers.',
      );
    if (
      promotion.minOrderValue !== null &&
      orderAmount < Number(promotion.minOrderValue)
    )
      throw new BadRequestException('Order does not meet minimum value.');

    const discountAmount =
      promotion.discountType === DiscountType.PERCENT
        ? Math.min(
            orderAmount,
            Math.round((orderAmount * Number(promotion.discountValue)) / 100),
          )
        : Math.min(orderAmount, Number(promotion.discountValue));

    return { promotion, discountAmount };
  }

  private async ensureCodeAvailable(code: string, currentId?: string) {
    const existing = await this.prisma.promotion.findUnique({
      where: { code: code.trim().toUpperCase() },
    });
    if (existing && existing.id !== currentId)
      throw new ConflictException('Promotion code already exists.');
  }

  private ensureDateRange(startDate: string, endDate: string) {
    if (new Date(startDate) > new Date(endDate))
      throw new BadRequestException('Start date must be before end date.');
  }
}
