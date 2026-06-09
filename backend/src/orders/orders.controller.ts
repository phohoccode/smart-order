import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OrderStatus, UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CancelOrderItemDto } from './dto/cancel-order-item.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles(UserRole.CUSTOMER)
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(user.id, dto);
  }

  @Get('my')
  @Roles(UserRole.CUSTOMER)
  findMy(@CurrentUser() user: AuthUser) {
    return this.ordersService.findMy(user.id);
  }

  @Get('my/:id')
  @Roles(UserRole.CUSTOMER)
  findMyOne(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.ordersService.findMyOne(user.id, id);
  }

  @Post(':id/cancel')
  @Roles(UserRole.ADMIN, UserRole.STAFF, UserRole.CUSTOMER)
  cancel(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: CancelOrderDto,
  ) {
    const customerId = user.role === UserRole.CUSTOMER ? user.id : undefined;
    return this.ordersService.cancel(id, user.id, dto, customerId);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  findAll(@Query('status') status?: OrderStatus) {
    return this.ordersService.findAll(status);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, user.id, dto);
  }

  @Post(':id/items/:itemId/cancel')
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  cancelItem(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Param('itemId') itemId: string,
    @Body() dto: CancelOrderItemDto,
  ) {
    return this.ordersService.cancelItem(id, itemId, user.id, dto);
  }
}
