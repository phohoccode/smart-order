import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { OptionalJwtAuthGuard } from '../common/guards/optional-jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { AiService } from './ai.service';
import { RecommendProductsDto } from './dto/recommend-products.dto';

type RequestWithUser = { user?: AuthUser | null };

@Controller('ai')
@ApiTags('AI')
@UseGuards(OptionalJwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('recommend-products')
  @ApiOkResponse({ description: 'Gợi ý sản phẩm bằng AI.' })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  recommendProducts(
    @Req() request: RequestWithUser,
    @Body() dto: RecommendProductsDto,
  ) {
    return this.aiService.recommendProducts(dto, request.user);
  }
}
