import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBannerDto } from './dto/create-banner.dto';
import { QueryBannersDto } from './dto/query-banners.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';
import { R2Service } from '../uploads/r2.service';

@Injectable()
export class BannersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
    private readonly r2Service: R2Service,
  ) {}

  async findPublic() {
    const now = new Date();

    return this.prisma.banner.findMany({
      where: {
        deletedAt: null,
        isActive: true,
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
        ],
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findAll(query: QueryBannersDto = {}) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 50,
    });
    const search = query.search?.trim();
    const where: Prisma.BannerWhereInput = {
      deletedAt: null,
      isActive:
        query.active === undefined || query.active === ''
          ? undefined
          : query.active === 'true',
      OR: search
        ? [
            { title: { contains: search } },
            { description: { contains: search } },
            { linkUrl: { contains: search } },
          ]
        : undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.banner.findMany({
        where,
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        skip,
        take: limit,
      }),
      this.prisma.banner.count({ where }),
    ]);

    return { items, meta: buildPaginationMeta({ page, limit }, total) };
  }

  async findOne(id: string) {
    const banner = await this.prisma.banner.findFirst({
      where: { id, deletedAt: null },
    });
    if (!banner) throw new NotFoundException('Banner không tồn tại.');
    return banner;
  }

  async create(dto: CreateBannerDto, actorId?: string) {
    this.ensureDateRange(dto.startsAt, dto.endsAt);
    const data: Prisma.BannerCreateInput = {
      title: dto.title,
      description: dto.description,
      imageUrl: dto.imageUrl,
      linkUrl: dto.linkUrl,
      sortOrder: dto.sortOrder,
      isActive: dto.isActive,
      startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined,
      endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
    };
    const banner = await this.prisma.banner.create({
      data,
    });

    await this.auditLogs.record({
      actorId,
      action: 'BANNER_CREATED',
      entity: 'Banner',
      entityId: banner.id,
      newValue: banner,
    });

    return banner;
  }

  async update(id: string, dto: UpdateBannerDto, actorId?: string) {
    const before = await this.findOne(id);
    this.ensureDateRange(dto.startsAt, dto.endsAt);
    const banner = await this.prisma.banner.update({
      where: { id },
      data: this.toBannerData(dto),
    });

    await this.auditLogs.record({
      actorId,
      action: 'BANNER_UPDATED',
      entity: 'Banner',
      entityId: id,
      oldValue: before,
      newValue: banner,
    });

    if (dto.imageUrl && dto.imageUrl !== before.imageUrl) {
      await this.r2Service.deleteManagedImage(before.imageUrl);
    }

    return banner;
  }

  async remove(id: string, actorId?: string) {
    const before = await this.findOne(id);
    const banner = await this.prisma.banner.update({
      where: { id },
      data: { isActive: false, deletedAt: new Date() },
    });

    await this.auditLogs.record({
      actorId,
      action: 'BANNER_DELETED',
      entity: 'Banner',
      entityId: id,
      oldValue: before,
      newValue: banner,
    });

    await this.r2Service.deleteManagedImage(before.imageUrl);

    return banner;
  }

  private toBannerData(dto: UpdateBannerDto): Prisma.BannerUpdateInput {
    return {
      title: dto.title,
      description: dto.description,
      imageUrl: dto.imageUrl,
      linkUrl: dto.linkUrl,
      sortOrder: dto.sortOrder,
      isActive: dto.isActive,
      startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined,
      endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined,
    };
  }

  private ensureDateRange(startsAt?: string, endsAt?: string) {
    if (startsAt && endsAt && new Date(startsAt) > new Date(endsAt)) {
      throw new BadRequestException(
        'Thời gian bắt đầu phải trước thời gian kết thúc.',
      );
    }
  }
}
