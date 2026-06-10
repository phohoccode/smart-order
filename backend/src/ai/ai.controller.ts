import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { OptionalJwtAuthGuard } from '../common/guards/optional-jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { AiService } from './ai.service';
import { RecommendProductsDto } from './dto/recommend-products.dto';

type RequestWithUser = { user?: AuthUser | null };

@Controller('ai')
@UseGuards(OptionalJwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('recommend-products')
  recommendProducts(
    @Req() request: RequestWithUser,
    @Body() dto: RecommendProductsDto,
  ) {
    return this.aiService.recommendProducts(dto, request.user);
  }
}
