import type { AuthUser } from '../common/types/auth-user';
import { AiService } from './ai.service';
import { RecommendProductsDto } from './dto/recommend-products.dto';
type RequestWithUser = {
    user?: AuthUser | null;
};
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    recommendProducts(request: RequestWithUser, dto: RecommendProductsDto): Promise<import("./ai.types").AiRecommendationResponse>;
}
export {};
