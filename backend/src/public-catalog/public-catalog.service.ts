import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, ProductStatus } from '@prisma/client';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';
import { ReviewsService } from '../reviews/reviews.service';
import { QueryPublicProductsDto } from './dto/query-public-products.dto';

const publicProductSelect = {
  id: true,
  name: true,
  slug: true,
  description: true,
  price: true,
  stock: true,
  status: true,
  isFeatured: true,
  categoryId: true,
  createdAt: true,
  updatedAt: true,
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      isActive: true,
    },
  },
  images: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      id: true,
      imageUrl: true,
      sortOrder: true,
    },
  },
} satisfies Prisma.ProductSelect;

const publicProductListSelect = {
  ...publicProductSelect,
  images: {
    orderBy: { sortOrder: 'asc' as const },
    take: 1,
    select: {
      id: true,
      imageUrl: true,
      sortOrder: true,
    },
  },
} satisfies Prisma.ProductSelect;

@Injectable()
export class PublicCatalogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reviewsService: ReviewsService,
  ) {}

  async findProducts(query: QueryPublicProductsDto) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 12,
      maxLimit: 100,
    });
    const search = query.search?.trim();
    const orderBy = this.buildProductOrderBy(query.sort);

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      status: ProductStatus.ACTIVE,
      category: { isActive: true, deletedAt: null },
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
        select: publicProductListSelect,
        orderBy,
        skip,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);
    const stats = await this.reviewsService.getStats(
      items.map((item) => item.id),
    );

    return {
      items: items.map((item) => ({
        ...item,
        averageRating: stats.get(item.id)?.averageRating ?? 0,
        reviewCount: stats.get(item.id)?.reviewCount ?? 0,
      })),
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  private buildProductOrderBy(
    sort?: QueryPublicProductsDto['sort'],
  ): Prisma.ProductOrderByWithRelationInput[] {
    switch (sort) {
      case 'price_asc':
        return [{ price: 'asc' }, { createdAt: 'desc' }];
      case 'price_desc':
        return [{ price: 'desc' }, { createdAt: 'desc' }];
      case 'name_asc':
        return [{ name: 'asc' }, { createdAt: 'desc' }];
      case 'newest':
        return [{ createdAt: 'desc' }];
      case 'featured':
      default:
        return [{ isFeatured: 'desc' }, { createdAt: 'desc' }];
    }
  }

  async findProductBySlug(slug: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        slug,
        deletedAt: null,
        status: ProductStatus.ACTIVE,
        category: { isActive: true, deletedAt: null },
      },
      select: publicProductSelect,
    });

    if (!product) {
      throw new NotFoundException('Sản phẩm không tồn tại.');
    }

    const reviews = await this.reviewsService.findByProduct(product.id);

    return {
      ...product,
      averageRating: reviews.averageRating,
      reviewCount: reviews.reviewCount,
      reviews: reviews.items,
    };
  }

  findCategories() {
    return this.prisma.category.findMany({
      where: { isActive: true, deletedAt: null },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { name: 'asc' },
    });
  }
}
