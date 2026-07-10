import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProductStatus } from '@prisma/client';
import { PaginationDto } from '../common/dto/pagination.dto';
import {
  buildPaginationMeta,
  parsePagination,
} from '../common/utils/pagination';
import { PrismaService } from '../prisma/prisma.service';

const favoriteProductInclude = {
  product: {
    include: {
      category: true,
      images: { orderBy: { sortOrder: 'asc' as const }, take: 1 },
    },
  },
};

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  async findMy(customerId: string, query: PaginationDto = {}) {
    const { limit, page, skip } = parsePagination(query, {
      defaultLimit: 12,
      maxLimit: 50,
    });
    const where = { customerId };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.favorite.findMany({
        where,
        include: favoriteProductInclude,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.favorite.count({ where }),
    ]);

    return {
      items: items.map((item) => ({
        id: item.id,
        createdAt: item.createdAt,
        product: item.product,
      })),
      meta: buildPaginationMeta({ page, limit }, total),
    };
  }

  async findMyProductIds(customerId: string) {
    const favorites = await this.prisma.favorite.findMany({
      where: { customerId },
      select: { productId: true },
    });

    return { productIds: favorites.map((item) => item.productId) };
  }

  async countMy(customerId: string) {
    const count = await this.prisma.favorite.count({ where: { customerId } });
    return { count };
  }

  async add(customerId: string, productId: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        id: productId,
        deletedAt: null,
        status: ProductStatus.ACTIVE,
      },
    });
    if (!product) throw new NotFoundException('Sản phẩm không tồn tại.');

    const favorite = await this.prisma.favorite.upsert({
      where: { customerId_productId: { customerId, productId } },
      update: {},
      create: { customerId, productId },
      include: favoriteProductInclude,
    });

    return {
      id: favorite.id,
      createdAt: favorite.createdAt,
      product: favorite.product,
    };
  }

  async remove(customerId: string, productId: string) {
    const favorite = await this.prisma.favorite.findUnique({
      where: { customerId_productId: { customerId, productId } },
    });
    if (!favorite) {
      throw new BadRequestException(
        'Sản phẩm chưa có trong danh sách yêu thích.',
      );
    }

    await this.prisma.favorite.delete({ where: { id: favorite.id } });
    return { productId, removed: true };
  }
}
