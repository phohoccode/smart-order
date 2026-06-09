import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CreatePosOrderDto } from './dto/create-pos-order.dto';
import { StaffPosService } from './staff-pos.service';

@Controller('staff/pos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.STAFF, UserRole.ADMIN)
export class StaffPosController {
  constructor(private readonly staffPosService: StaffPosService) {}

  @Get('products')
  findProducts(@Query() query: { search?: string; categoryId?: string }) {
    return this.staffPosService.findProducts(query);
  }

  @Post('orders')
  createOrder(@CurrentUser() user: AuthUser, @Body() dto: CreatePosOrderDto) {
    return this.staffPosService.createOrder(user.id, dto);
  }
}
