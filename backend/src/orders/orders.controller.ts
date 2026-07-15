import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { isUUID } from 'class-validator';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CancelOrderItemDto } from './dto/cancel-order-item.dto';
import { CancelOrderDto } from './dto/cancel-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { QueryOrdersDto } from './dto/query-orders.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
@ApiTags('Orders')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ description: 'Thiếu hoặc sai JWT access token.' })
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Tạo đơn hàng thành công.' })
  @ApiBadRequestResponse({
    description: 'Giỏ hàng, địa chỉ hoặc thanh toán không hợp lệ.',
  })
  @Roles(UserRole.CUSTOMER)
  create(
    @CurrentUser() user: AuthUser,
    @Headers('idempotency-key') rawIdempotencyKey: string | undefined,
    @Body() dto: CreateOrderDto,
  ) {
    const idempotencyKey = rawIdempotencyKey?.trim();
    if (!idempotencyKey || !isUUID(idempotencyKey, '4')) {
      throw new BadRequestException(
        'Idempotency-Key phải là UUID v4 hợp lệ.',
      );
    }
    return this.ordersService.create(user.id, dto, idempotencyKey);
  }

  @Get('my')
  @ApiOkResponse({ description: 'Danh sách đơn hàng của khách hàng.' })
  @Roles(UserRole.CUSTOMER)
  findMy(@CurrentUser() user: AuthUser, @Query() query: QueryOrdersDto) {
    return this.ordersService.findMy(user.id, query);
  }

  @Get('my/:id')
  @ApiOkResponse({ description: 'Chi tiết đơn hàng của khách hàng.' })
  @ApiNotFoundResponse({ description: 'Không tìm thấy đơn hàng.' })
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
  @ApiForbiddenResponse({ description: 'Không có quyền quản lý đơn hàng.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('orders:manage')
  findAll(@Query() query: QueryOrdersDto) {
    return this.ordersService.findAll(query);
  }

  @Get(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('orders:manage')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/status')
  @ApiForbiddenResponse({ description: 'Không có quyền quản lý đơn hàng.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('orders:manage')
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, user.id, dto);
  }

  @Post(':id/items/:itemId/cancel')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('orders:manage')
  cancelItem(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Param('itemId') itemId: string,
    @Body() dto: CancelOrderItemDto,
  ) {
    return this.ordersService.cancelItem(id, itemId, user.id, dto);
  }
}
