import type { AuthUser } from '../common/types/auth-user';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { RecommendProductsDto } from './dto/recommend-products.dto';
import { AiRecommendationResponse } from './ai.types';
export declare class AiService {
    private readonly prisma;
    private readonly settingsService;
    constructor(prisma: PrismaService, settingsService: SettingsService);
    recommendProducts(dto: RecommendProductsDto, user?: AuthUser | null): Promise<AiRecommendationResponse>;
    private normalize;
    private extractKeywords;
    private extractMaxPrice;
    private containsAny;
    private buildReason;
    private buildReply;
}
