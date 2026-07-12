import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DiscountType, Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { ApplyPromotionDto } from './dto/apply-promotion.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { QueryPromotionsDto } from './dto/query-promotions.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';

type PromotionSnapshotInput = {
  id: string;
  code: string;
  name: string;
  discountType: DiscountType;
  discountValue: Prisma.Decimal;
  minOrderValue: Prisma.Decimal | null;
  usageLimit: number | null;
  usedCount: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  vipOnly: boolean;
  deletedAt: Date | null;
};

@Injectable()
export class PromotionsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
  ) {}

  async findAll(query: QueryPromotionsDto = {}) {
    const isActive =
      query.active === undefined || query.active === ''
        ? undefined
        : query.active === 'true';
    const search = query.search?.trim();
    const where: Prisma.PromotionWhereInput = {
      deletedAt: null,
      isActive,
      ...(search
        ? {
            OR: [
              { code: { contains: search } },
              { name: { contains: search } },
              { description: { contains: search } },
            ],
          }
        : {}),
    };

    if (!query.page && !query.limit && !search) {
      return this.prisma.promotion.findMany({
        where,
        orderBy: { createdAt: 'desc' },
      });
    }

    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });

    const [items, total] = await this.prisma.$transaction([
      this.prisma.promotion.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.promotion.count({ where }),
    ]);

    return {
      items,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findOne(id: string) {
    const promotion = await this.prisma.promotion.findFirst({
      where: { id, deletedAt: null },
    });
    if (!promotion) throw new NotFoundException('Mã khuyến mãi không tồn tại.');
    return promotion;
  }

  async findAvailable(customerId: string, orderAmount?: number) {
    const customer = await this.prisma.user.findUnique({
      where: { id: customerId },
      select: { isVip: true },
    });

    if (!customer) throw new NotFoundException('Khách hàng không tồn tại.');

    const now = new Date();
    const promotions = await this.prisma.promotion.findMany({
      where: {
        deletedAt: null,
        isActive: true,
        startDate: { lte: now },
        endDate: { gte: now },
        ...(customer.isVip ? {} : { vipOnly: false }),
        ...(orderAmount === undefined
          ? {}
          : {
              OR: [
                { minOrderValue: null },
                { minOrderValue: { lte: orderAmount } },
              ],
            }),
      },
      orderBy: { endDate: 'asc' },
      take: 50,
    });

    const items = promotions.filter(
      (promotion) =>
        promotion.usageLimit === null ||
        promotion.usedCount < promotion.usageLimit,
    );

    return {
      items: items.map((promotion) => ({
        id: promotion.id,
        code: promotion.code,
        name: promotion.name,
        description: promotion.description,
        discountType: promotion.discountType,
        discountValue: Number(promotion.discountValue),
        minOrderAmount:
          promotion.minOrderValue === null
            ? null
            : Number(promotion.minOrderValue),
        expiresAt: promotion.endDate.toISOString(),
      })),
    };
  }

  async create(dto: CreatePromotionDto, actorId?: string) {
    await this.ensureCodeAvailable(dto.code);
    this.ensureDateRange(dto.startDate, dto.endDate);
    this.ensureDiscountValue(dto.discountType, dto.discountValue);

    const promotion = await this.prisma.promotion.create({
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

    await this.auditLogs.record({
      actorId,
      action: 'PROMOTION_CREATED',
      entity: 'Promotion',
      entityId: promotion.id,
      newValue: this.snapshot(promotion),
    });

    return promotion;
  }

  async update(id: string, dto: UpdatePromotionDto, actorId?: string) {
    const before = await this.findOne(id);
    if (dto.code) await this.ensureCodeAvailable(dto.code, id);
    if (dto.startDate && dto.endDate) {
      this.ensureDateRange(dto.startDate, dto.endDate);
    }
    if (dto.discountType !== undefined || dto.discountValue !== undefined) {
      this.ensureDiscountValue(
        dto.discountType ?? before.discountType,
        dto.discountValue ?? Number(before.discountValue),
      );
    }

    const promotion = await this.prisma.promotion.update({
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

    await this.auditLogs.record({
      actorId,
      action: 'PROMOTION_UPDATED',
      entity: 'Promotion',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(promotion),
    });

    return promotion;
  }

  async remove(id: string, actorId?: string) {
    const before = await this.findOne(id);
    const promotion = await this.prisma.promotion.update({
      where: { id },
      data: { isActive: false, deletedAt: new Date() },
    });

    await this.auditLogs.record({
      actorId,
      action: 'PROMOTION_DELETED',
      entity: 'Promotion',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(promotion),
    });

    return promotion;
  }

  async apply(customerId: string, dto: ApplyPromotionDto) {
    const customer = await this.prisma.user.findUnique({
      where: { id: customerId },
    });
    if (!customer) throw new NotFoundException('Khách hàng không tồn tại.');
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
    if (!promotion) throw new NotFoundException('Mã khuyến mãi không tồn tại.');

    const now = new Date();
    if (!promotion.isActive) {
      throw new BadRequestException('Mã khuyến mãi không còn hiệu lực.');
    }
    if (promotion.startDate > now || promotion.endDate < now) {
      throw new BadRequestException(
        'Mã khuyến mãi chưa đến hạn sử dụng hoặc đã hết hạn.',
      );
    }
    if (
      promotion.usageLimit !== null &&
      promotion.usedCount >= promotion.usageLimit
    ) {
      throw new BadRequestException('Mã khuyến mãi đã hết lượt sử dụng.');
    }
    if (promotion.vipOnly && !isVip) {
      throw new BadRequestException(
        'Mã khuyến mãi chỉ áp dụng cho khách hàng VIP.',
      );
    }
    if (
      promotion.minOrderValue !== null &&
      orderAmount < Number(promotion.minOrderValue)
    ) {
      throw new BadRequestException(
        'Giá trị đơn hàng không đủ để áp dụng mã khuyến mãi.',
      );
    }

    const discountAmount =
      promotion.discountType === DiscountType.PERCENT
        ? Math.min(
            orderAmount,
            Math.round((orderAmount * Number(promotion.discountValue)) / 100),
          )
        : Math.min(orderAmount, Number(promotion.discountValue));

    return { promotion, discountAmount };
  }

  private snapshot(promotion: PromotionSnapshotInput) {
    return {
      id: promotion.id,
      code: promotion.code,
      name: promotion.name,
      discountType: promotion.discountType,
      discountValue: Number(promotion.discountValue),
      minOrderValue:
        promotion.minOrderValue === null
          ? null
          : Number(promotion.minOrderValue),
      usageLimit: promotion.usageLimit,
      usedCount: promotion.usedCount,
      startDate: promotion.startDate.toISOString(),
      endDate: promotion.endDate.toISOString(),
      isActive: promotion.isActive,
      vipOnly: promotion.vipOnly,
      deletedAt: promotion.deletedAt?.toISOString() ?? null,
    };
  }

  private async ensureCodeAvailable(code: string, currentId?: string) {
    const existing = await this.prisma.promotion.findUnique({
      where: { code: code.trim().toUpperCase() },
    });
    if (existing && existing.id !== currentId) {
      throw new ConflictException('Mã khuyến mãi đã tồn tại.');
    }
  }

  private ensureDateRange(startDate: string, endDate: string) {
    if (new Date(startDate) > new Date(endDate)) {
      throw new BadRequestException('Ngày bắt đầu phải trước ngày kết thúc.');
    }
  }

  private ensureDiscountValue(
    discountType: DiscountType,
    discountValue: number,
  ) {
    if (discountType === DiscountType.PERCENT) {
      if (
        !Number.isInteger(discountValue) ||
        discountValue < 0 ||
        discountValue > 100
      ) {
        throw new BadRequestException(
          'Giá trị giảm phần trăm phải là số nguyên từ 0 đến 100.',
        );
      }
      return;
    }

    if (discountValue < 1000 || discountValue % 1000 !== 0) {
      throw new BadRequestException(
        'Giá trị giảm theo số tiền phải tối thiểu 1.000 VND và là bội số của 1.000 VND.',
      );
    }
  }
}
