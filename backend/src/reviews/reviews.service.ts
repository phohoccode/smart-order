import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderItemStatus, OrderStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

const reviewInclude = {
  customer: { select: { id: true, name: true, avatarUrl: true } },
  product: { select: { id: true, name: true, slug: true } },
  order: { select: { id: true, orderCode: true } },
};

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(customerId: string, dto: CreateReviewDto) {
    const orderItem = await this.prisma.orderItem.findFirst({
      where: {
        id: dto.orderItemId,
        orderId: dto.orderId,
        status: OrderItemStatus.ACTIVE,
        order: {
          customerId,
          status: OrderStatus.COMPLETED,
        },
      },
      select: { productId: true },
    });

    if (!orderItem) {
      throw new BadRequestException(
        'Chỉ có thể đánh giá sản phẩm trong đơn hàng đã hoàn tất.',
      );
    }

    const product = await this.prisma.product.findFirst({
      where: { id: orderItem.productId, deletedAt: null },
      select: { id: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found.');
    }

    const existing = await this.prisma.review.findUnique({
      where: {
        orderId_productId: {
          orderId: dto.orderId,
          productId: orderItem.productId,
        },
      },
    });

    if (existing) {
      throw new ConflictException(
        'Sản phẩm này đã được đánh giá trong đơn hàng.',
      );
    }

    try {
      return await this.prisma.review.create({
        data: {
          customerId,
          orderId: dto.orderId,
          productId: orderItem.productId,
          rating: dto.rating,
          comment: dto.comment?.trim() || null,
        },
        include: reviewInclude,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Sản phẩm này đã được đánh giá trong đơn hàng.',
        );
      }
      throw error;
    }
  }

  async findByProduct(productId: string) {
    const [items, aggregate] = await this.prisma.$transaction([
      this.prisma.review.findMany({
        where: { productId },
        include: reviewInclude,
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
      this.prisma.review.aggregate({
        where: { productId },
        _avg: { rating: true },
        _count: { rating: true },
      }),
    ]);

    return {
      items,
      averageRating: aggregate._avg.rating ?? 0,
      reviewCount: aggregate._count.rating,
    };
  }

  findMy(customerId: string) {
    return this.prisma.review.findMany({
      where: { customerId },
      include: reviewInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async getStats(productIds: string[]) {
    if (!productIds.length) {
      return new Map<string, { averageRating: number; reviewCount: number }>();
    }

    const stats = await this.prisma.review.groupBy({
      by: ['productId'],
      where: { productId: { in: productIds } },
      _avg: { rating: true },
      _count: { rating: true },
    });

    return new Map(
      stats.map((item) => [
        item.productId,
        {
          averageRating: item._avg.rating ?? 0,
          reviewCount: item._count.rating,
        },
      ]),
    );
  }
}
