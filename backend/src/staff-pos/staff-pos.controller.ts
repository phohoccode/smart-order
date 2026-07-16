import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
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
import { CreatePosOrderDto } from './dto/create-pos-order.dto';
import { PosProductAvailabilityDto } from './dto/pos-product-availability.dto';
import { StaffPosService } from './staff-pos.service';

@Controller('staff/pos')
@ApiTags('POS')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
@Roles(UserRole.STAFF, UserRole.ADMIN)
@Permissions('pos:use')
export class StaffPosController {
  constructor(private readonly staffPosService: StaffPosService) {}

  @Get('products')
  @ApiOkResponse({ description: 'Danh sách sản phẩm cho POS.' })
  findProducts(
    @Query()
    query: {
      categoryId?: string;
      limit?: string;
      page?: string;
      search?: string;
    },
  ) {
    return this.staffPosService.findProducts(query);
  }

  @Post('orders')
  @ApiCreatedResponse({ description: 'Tạo đơn hàng tại quầy.' })
  createOrder(@CurrentUser() user: AuthUser, @Body() dto: CreatePosOrderDto) {
    return this.staffPosService.createOrder(user, dto);
  }

  @Post('products/availability')
  @ApiOkResponse({
    description: 'Tồn kho mới nhất của sản phẩm trong giỏ POS.',
  })
  findProductAvailability(@Body() dto: PosProductAvailabilityDto) {
    return this.staffPosService.findProductAvailability(dto.productIds);
  }
}
