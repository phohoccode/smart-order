import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { ApplyPromotionDto } from './dto/apply-promotion.dto';
import { AvailablePromotionsQueryDto } from './dto/available-promotions-query.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { QueryPromotionsDto } from './dto/query-promotions.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { PromotionsService } from './promotions.service';

@Controller('promotions')
@ApiTags('Promotions')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  @Get()
  @ApiOkResponse({ description: 'Danh sách khuyến mãi.' })
  @ApiForbiddenResponse({ description: 'Không có quyền quản lý khuyến mãi.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('promotions:manage')
  findAll(@Query() query: QueryPromotionsDto) {
    return this.promotionsService.findAll(query);
  }

  @Get('available')
  @ApiOkResponse({
    description: 'Danh sách khuyến mãi khả dụng cho khách hàng.',
  })
  @Roles(UserRole.CUSTOMER)
  findAvailable(
    @CurrentUser() user: AuthUser,
    @Query() query: AvailablePromotionsQueryDto,
  ) {
    return this.promotionsService.findAvailable(user.id, query.orderAmount);
  }

  @Post('apply')
  @ApiOkResponse({ description: 'Áp dụng mã khuyến mãi.' })
  @Roles(UserRole.CUSTOMER)
  apply(@CurrentUser() user: AuthUser, @Body() dto: ApplyPromotionDto) {
    return this.promotionsService.apply(user.id, dto);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Tạo khuyến mãi thành công.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('promotions:manage')
  create(@CurrentUser() user: AuthUser, @Body() dto: CreatePromotionDto) {
    return this.promotionsService.create(dto, user.id);
  }

  @Get(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('promotions:manage')
  findOne(@Param('id') id: string) {
    return this.promotionsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('promotions:manage')
  update(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdatePromotionDto,
  ) {
    return this.promotionsService.update(id, dto, user.id);
  }

  @Delete(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('promotions:manage')
  remove(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.promotionsService.remove(id, user.id);
  }
}
