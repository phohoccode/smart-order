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
  'tim',
  'goi',
  'y',
]);

type RecommendationIntent = {
  broadDrink: boolean;
  cheap: boolean;
  coffee: boolean;
  featured: boolean;
  light: boolean;
  snack: boolean;
  tea: boolean;
};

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
      throw new BadRequestException('Tính năng AI tư vấn hiện đang tạm tắt.');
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
    const intent = this.detectIntent(message);
    const keywords = this.extractKeywords(message);
    const hasMeaningfulSignal =
      requestedMaxPrice !== null ||
      Object.values(intent).some(Boolean) ||
      keywords.length > 0;

    const ranked = products
      .map((product) => {
        const searchable = this.normalize(
          `${product.name} ${product.slug} ${product.description ?? ''} ${product.category.name}`,
        );
        const price = Number(product.price);
        const keywordHits = keywords.filter((keyword) =>
          searchable.includes(keyword),
        ).length;
        let score = keywordHits * 10;

        if (requestedMaxPrice !== null && price > requestedMaxPrice) {
          return { product, score: Number.NEGATIVE_INFINITY };
        }
        if (requestedMaxPrice !== null && price <= requestedMaxPrice)
          score += 12;
        if (intent.cheap) score += Math.max(0, 8 - price / 10000);
        if (product.isFeatured) score += 2;

        if (
          intent.coffee &&
          this.containsAny(searchable, ['coffee', 'cafe', 'ca phe'])
        )
          score += 18;
        if (
          intent.tea &&
          this.containsAny(searchable, ['tea', 'tra', 'milk tea'])
        )
          score += 18;
        if (
          intent.snack &&
          this.containsAny(searchable, [
            'snack',
            'an nhe',
            'banh',
            'flan',
            'dessert',
          ])
        )
          score += 18;
        if (
          intent.broadDrink &&
          this.containsAny(searchable, [
            'coffee',
            'cafe',
            'ca phe',
            'tea',
            'tra',
            'juice',
            'drink',
          ])
        )
          score += 8;
        if (
          intent.light &&
          this.containsAny(searchable, [
            'salad',
            'snack',
            'an nhe',
            'tra',
            'juice',
            'flan',
          ])
        )
          score += 8;
        if (intent.featured && product.isFeatured) score += 14;
        if (
          message.includes('it ngot') &&
          this.containsAny(searchable, [
            'it duong',
            'khong duong',
            'tra',
            'coffee',
            'ca phe',
          ])
        )
          score += 6;
        if (
          message.includes('cay') &&
          this.containsAny(searchable, ['cay', 'spicy'])
        )
          score += 6;

        return { product, score };
      })
      .filter((item) => item.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          (intent.cheap || requestedMaxPrice !== null
            ? Number(a.product.price) - Number(b.product.price)
            : Number(b.product.isFeatured) - Number(a.product.isFeatured)),
      )
      .slice(0, 5);

    const fallbackRanked =
      !ranked.length && hasMeaningfulSignal && (intent.featured || intent.cheap)
        ? products
            .map((product) => ({
              product,
              score:
                (product.isFeatured ? 4 : 0) -
                (intent.cheap ? Number(product.price) / 10000 : 0),
            }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 5)
        : [];

    const selected = (ranked.length ? ranked : fallbackRanked).map(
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
          intent,
        ),
      }),
    );

    const response: AiRecommendationResponse = {
      reply: this.buildReply(
        selected.length,
        requestedMaxPrice,
        Boolean(fallbackRanked.length),
      ),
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
      .filter(
        (word) =>
          word.length >= 3 && !stopWords.has(word) && !/^\d+k?$/.test(word),
      );
  }

  private extractMaxPrice(message: string) {
    const match = message.match(
      /(?:duoi|toi da|<=|<)\s*(\d{1,9})\s*(k|nghin|ngan)?/,
    );
    if (!match) return null;

    const base = Number(match[1]);
    const value = match[2] ? base * 1000 : base;
    return Number.isFinite(value) ? value : null;
  }

  private detectIntent(message: string): RecommendationIntent {
    return {
      broadDrink: this.containsAny(message, [
        'do uong',
        'nuoc',
        'drink',
        'beverage',
      ]),
      cheap: this.containsAny(message, [
        're',
        'gia thap',
        'binh dan',
        'tiet kiem',
      ]),
      coffee: this.containsAny(message, ['ca phe', 'cafe', 'coffee']),
      featured: this.containsAny(message, [
        'ban chay',
        'noi bat',
        'pho bien',
        'best seller',
      ]),
      light: this.containsAny(message, ['nhe', 'an nhe', 'it no']),
      snack: this.containsAny(message, [
        'do an nhe',
        'an nhe',
        'snack',
        'banh',
        'dessert',
      ]),
      tea: this.containsAny(message, ['tra', 'tea', 'milk tea']),
    };
  }

  private containsAny(value: string, keywords: string[]) {
    return keywords.some((keyword) => value.includes(keyword));
  }

  private buildReason(
    score: number,
    maxPrice: number | null,
    price: number,
    intent: RecommendationIntent,
  ) {
    if (maxPrice && price <= maxPrice)
      return 'Phù hợp với ngân sách bạn yêu cầu.';
    if (intent.coffee) return 'Phù hợp với nhu cầu tìm món cà phê.';
    if (intent.tea) return 'Phù hợp với nhu cầu tìm món trà.';
    if (intent.snack || intent.light) return 'Phù hợp với nhu cầu món ăn nhẹ.';
    if (intent.featured) return 'Đây là món nổi bật đang còn hàng.';
    if (score > 0) return 'Có thông tin khớp với yêu cầu của bạn.';
    return 'Gợi ý phổ biến đang còn hàng.';
  }

  private buildReply(
    count: number,
    maxPrice: number | null,
    isFallback: boolean,
  ) {
    if (!count)
      return 'Mình chưa tìm thấy món thật sự phù hợp, bạn có thể mô tả rõ hơn.';
    if (maxPrice) {
      return `Mình tìm thấy ${count} món còn hàng phù hợp với ngân sách của bạn.`;
    }
    if (isFallback) {
      return `Mình chưa tìm thấy kết quả khớp thật rõ, dưới đây là ${count} gợi ý phổ biến.`;
    }
    return `Mình tìm thấy ${count} món phù hợp với yêu cầu của bạn.`;
  }
}
