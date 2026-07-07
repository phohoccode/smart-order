import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, ProductStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ReviewsService } from '../reviews/reviews.service';

@Injectable()
export class PublicCatalogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reviewsService: ReviewsService,
  ) {}

  async findProducts(query: {
    search?: string;
    categoryId?: string;
    page?: string;
    limit?: string;
    sort?: string;
  }) {
    const page = Math.max(Number(query.page ?? 1), 1);
    const requestedLimit = Number(query.limit ?? 12);
    const limit =
      Number.isFinite(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 12;
    const skip = (page - 1) * limit;
    const orderBy = this.buildProductOrderBy(query.sort);

    const where: Prisma.ProductWhereInput = {
      deletedAt: null,
      status: ProductStatus.ACTIVE,
      category: { isActive: true, deletedAt: null },
      categoryId: query.categoryId || undefined,
      OR: query.search
        ? [
            { name: { contains: query.search } },
            { slug: { contains: query.search } },
            { description: { contains: query.search } },
          ]
        : undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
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
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  private buildProductOrderBy(
    sort?: string,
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
      include: { category: true, images: { orderBy: { sortOrder: 'asc' } } },
    });

    if (!product) {
      throw new NotFoundException('Product not found.');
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
      orderBy: { name: 'asc' },
    });
  }
}
