import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';
import { StaffPosService } from './staff-pos.service';

@Controller('staff/pos')
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
@Roles(UserRole.STAFF, UserRole.ADMIN)
@Permissions('pos:use')
export class StaffPosController {
  constructor(private readonly staffPosService: StaffPosService) {}

  @Get('products')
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
  createOrder(@CurrentUser() user: AuthUser, @Body() dto: CreatePosOrderDto) {
    return this.staffPosService.createOrder(user.id, dto);
  }
}
