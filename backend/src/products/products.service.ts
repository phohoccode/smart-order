import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, ProductStatus } from '@prisma/client';
import { AuditLogsService } from '../audit-logs/audit-logs.service';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { createSlug } from '../common/utils/slug';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { R2Service } from '../uploads/r2.service';

type ProductSnapshotInput = {
  id: string;
  name: string;
  slug: string;
  price: Prisma.Decimal;
  stock: number;
  status: ProductStatus;
  categoryId: string;
  isFeatured: boolean;
  deletedAt: Date | null;
};

@Injectable()
export class ProductsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService,
    private readonly r2Service: R2Service,
  ) {}

  async findAll(query: QueryProductsDto) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 10,
      maxLimit: 100,
    });
    const search = query.search?.trim();

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      status: query.status ?? { not: ProductStatus.DELETED },
      categoryId: query.categoryId || undefined,
      OR: search
        ? [
            { name: { contains: search } },
            { slug: { contains: search } },
            { description: { contains: search } },
          ]
        : undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: {
          category: true,
          images: { orderBy: { sortOrder: 'asc' }, take: 1 },
        },
        orderBy: { [query.sortBy ?? 'createdAt']: query.sortOrder ?? 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      items,
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findFirst({
      where: { id, deletedAt: null },
      include: { category: true, images: true },
    });

    if (!product) {
      throw new NotFoundException('Sản phẩm không tồn tại.');
    }

    return product;
  }

  async create(dto: CreateProductDto, actorId?: string) {
    await this.ensureCategoryExists(dto.categoryId);
    const slug = dto.slug?.trim() || createSlug(dto.name);
    await this.ensureSlugAvailable(slug);

    const product = await this.prisma.product.create({
      data: {
        name: dto.name,
        slug,
        description: dto.description,
        price: dto.price,
        stock: dto.stock,
        categoryId: dto.categoryId,
        status: dto.status ?? ProductStatus.ACTIVE,
        isFeatured: dto.isFeatured ?? false,
        images: dto.imageUrl
          ? { create: { imageUrl: dto.imageUrl, sortOrder: 0 } }
          : undefined,
      },
      include: { category: true, images: true },
    });

    await this.auditLogs.record({
      actorId,
      action: 'PRODUCT_CREATED',
      entity: 'Product',
      entityId: product.id,
      newValue: this.snapshot(product),
    });

    return product;
  }

  async update(id: string, dto: UpdateProductDto, actorId?: string) {
    const before = await this.findOne(id);

    if (dto.categoryId) {
      await this.ensureCategoryExists(dto.categoryId);
    }

    const slug =
      dto.slug?.trim() || (dto.name ? createSlug(dto.name) : undefined);

    if (slug) {
      await this.ensureSlugAvailable(slug, id);
    }

    const imagesUpdate =
      dto.imageUrl === undefined
        ? undefined
        : {
            deleteMany: {},
            ...(dto.imageUrl
              ? { create: { imageUrl: dto.imageUrl, sortOrder: 0 } }
              : {}),
          };

    const product = await this.prisma.product.update({
      where: { id },
      data: {
        name: dto.name,
        slug,
        description: dto.description,
        price: dto.price,
        stock: dto.stock,
        categoryId: dto.categoryId,
        status: dto.status,
        isFeatured: dto.isFeatured,
        images: imagesUpdate,
      },
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
      },
    });

    await this.auditLogs.record({
      actorId,
      action: 'PRODUCT_UPDATED',
      entity: 'Product',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(product),
    });

    if (dto.imageUrl !== undefined) {
      const retainedUrl = dto.imageUrl || null;
      await Promise.all(
        before.images
          .filter((image) => image.imageUrl !== retainedUrl)
          .map((image) => this.r2Service.deleteManagedImage(image.imageUrl)),
      );
    }

    return product;
  }

  async updateStatus(
    id: string,
    dto: UpdateProductStatusDto,
    actorId?: string,
  ) {
    const before = await this.findOne(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: {
        status: dto.status,
        deletedAt: dto.status === ProductStatus.DELETED ? new Date() : null,
      },
    });

    await this.auditLogs.record({
      actorId,
      action: 'PRODUCT_STATUS_UPDATED',
      entity: 'Product',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(product),
    });

    return product;
  }

  async remove(id: string, actorId?: string) {
    const before = await this.findOne(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: { status: ProductStatus.DELETED, deletedAt: new Date() },
    });

    await this.auditLogs.record({
      actorId,
      action: 'PRODUCT_DELETED',
      entity: 'Product',
      entityId: id,
      oldValue: this.snapshot(before),
      newValue: this.snapshot(product),
    });

    await Promise.all(
      before.images.map((image) =>
        this.r2Service.deleteManagedImage(image.imageUrl),
      ),
    );

    return product;
  }

  private snapshot(product: ProductSnapshotInput) {
    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.price),
      stock: product.stock,
      status: product.status,
      categoryId: product.categoryId,
      isFeatured: product.isFeatured,
      deletedAt: product.deletedAt?.toISOString() ?? null,
    };
  }

  private async ensureCategoryExists(categoryId: string) {
    const category = await this.prisma.category.findFirst({
      where: { id: categoryId, deletedAt: null, isActive: true },
    });

    if (!category) {
      throw new NotFoundException('Danh mục không tồn tại.');
    }
  }

  private async ensureSlugAvailable(slug: string, currentId?: string) {
    const existing = await this.prisma.product.findUnique({ where: { slug } });

    if (existing && existing.id !== currentId) {
      throw new ConflictException('Slug sản phẩm đã tồn tại.');
    }
  }
}
