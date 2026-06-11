import { BadRequestException, Injectable } from '@nestjs/common';
import { ProductStatus } from '@prisma/client';
import type { AuthUser } from '../common/types/auth-user';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { RecommendProductsDto } from './dto/recommend-products.dto';
import { AiRecommendationResponse, AiRecommendedProduct } from './ai.types';

const stopWords = new Set([
  'toi',
  'muon',
  'mon',
  'gia',
  'duoi',
  'tren',
  'cho',
  'can',
  'an',
  'uong',
  'va',
  'hoac',
  'mot',
  'cac',
  'the',
]);

@Injectable()
export class AiService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly settingsService: SettingsService,
  ) {}

  async recommendProducts(
    dto: RecommendProductsDto,
    user?: AuthUser | null,
  ): Promise<AiRecommendationResponse> {
    const settings = await this.settingsService.findAll();
    if (!settings.aiRecommendationEnabled) {
      throw new BadRequestException(
        'Tính năng AI tư vấn hiện đang tạm tắt.',
      );
    }

    const products = await this.prisma.product.findMany({
      where: {
        deletedAt: null,
        status: ProductStatus.ACTIVE,
        stock: { gt: 0 },
        category: { isActive: true, deletedAt: null },
      },
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' }, take: 1 },
      },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
      take: 80,
    });

    const message = this.normalize(dto.message);
    const requestedMaxPrice = this.extractMaxPrice(message);
    const keywords = this.extractKeywords(message);

    const ranked = products
      .map((product) => {
        const searchable = this.normalize(
          `${product.name} ${product.slug} ${product.description ?? ''} ${product.category.name}`,
        );
        const price = Number(product.price);
        const keywordHits = keywords.filter((keyword) =>
          searchable.includes(keyword),
        ).length;
        let score = keywordHits * 8;

        if (requestedMaxPrice && price <= requestedMaxPrice) score += 10;
        if (requestedMaxPrice && price > requestedMaxPrice) score -= 12;
        if (product.isFeatured) score += 2;
        if (
          message.includes('nhe') &&
          this.containsAny(searchable, ['salad', 'snack', 'tra', 'juice'])
        )
          score += 4;
        if (
          message.includes('it ngot') &&
          this.containsAny(searchable, [
            'it duong',
            'khong duong',
            'tra',
            'coffee',
          ])
        )
          score += 4;
        if (
          message.includes('cay') &&
          this.containsAny(searchable, ['cay', 'spicy'])
        )
          score += 4;

        return { product, score };
      })
      .filter((item) => item.score > -10)
      .sort(
        (a, b) =>
          b.score - a.score ||
          Number(a.product.price) - Number(b.product.price),
      )
      .slice(0, 5);

    const selected = (
      ranked.length
        ? ranked
        : products.slice(0, 5).map((product) => ({ product, score: 0 }))
    ).map(
      ({ product, score }): AiRecommendedProduct => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: Number(product.price),
        stock: product.stock,
        categoryName: product.category.name,
        imageUrl: product.images[0]?.imageUrl ?? null,
        reason: this.buildReason(
          score,
          requestedMaxPrice,
          Number(product.price),
        ),
      }),
    );

    const response: AiRecommendationResponse = {
      reply: this.buildReply(selected.length, requestedMaxPrice),
      products: selected,
    };

    await this.prisma.aiRecommendationLog.create({
      data: {
        customerId: user?.id,
        prompt: dto.message,
        response: response,
      },
    });

    return response;
  }

  private normalize(value: string) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private extractKeywords(message: string) {
    return message
      .split(' ')
      .map((word) => word.trim())
      .filter((word) => word.length >= 3 && !stopWords.has(word));
  }

  private extractMaxPrice(message: string) {
    const match = message.match(/(?:duoi|toi da|<=|<)\s*(\d{4,9})/);
    if (!match) return null;

    const value = Number(match[1]);
    return Number.isFinite(value) ? value : null;
  }

  private containsAny(value: string, keywords: string[]) {
    return keywords.some((keyword) => value.includes(keyword));
  }

  private buildReason(score: number, maxPrice: number | null, price: number) {
    if (maxPrice && price <= maxPrice)
      return 'Matches your budget and request.';
    if (score > 0) return 'Matches keywords from your request.';
    return 'Popular available item from the menu.';
  }

  private buildReply(count: number, maxPrice: number | null) {
    if (!count) return 'No available products match this request right now.';
    if (maxPrice) {
      return `I found ${count} available option(s), prioritizing items within your budget.`;
    }
    return `I found ${count} available option(s) that best match your request.`;
  }
}
