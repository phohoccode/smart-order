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
import { DeliveryZonesService } from './delivery-zones.service';
import { CreateDeliveryZoneDto } from './dto/create-delivery-zone.dto';
import { QueryDeliveryZonesDto } from './dto/query-delivery-zones.dto';
import { UpdateDeliveryZoneStatusDto } from './dto/update-delivery-zone-status.dto';
import { UpdateDeliveryZoneDto } from './dto/update-delivery-zone.dto';

@Controller('delivery-zones')
@ApiTags('Delivery Zones')
export class DeliveryZonesController {
  constructor(private readonly deliveryZonesService: DeliveryZonesService) {}

  @Get()
  @ApiOkResponse({ description: 'Danh sách khu vực giao hàng.' })
  findAll(@Query() query: QueryDeliveryZonesDto) {
    return this.deliveryZonesService.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Chi tiết khu vực giao hàng.' })
  @ApiBearerAuth('access-token')
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('delivery-zones:manage')
  findOne(@Param('id') id: string) {
    return this.deliveryZonesService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('access-token')
  @ApiCreatedResponse({ description: 'Tạo khu vực giao hàng thành công.' })
  @ApiForbiddenResponse({
    description: 'Không có quyền quản lý khu vực giao hàng.',
  })
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('delivery-zones:manage')
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateDeliveryZoneDto) {
    return this.deliveryZonesService.create(dto, user.id);
  }

  @Patch(':id')
  @ApiBearerAuth('access-token')
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('delivery-zones:manage')
  update(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateDeliveryZoneDto,
  ) {
    return this.deliveryZonesService.update(id, dto, user.id);
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('delivery-zones:manage')
  remove(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.deliveryZonesService.remove(id, user.id);
  }

  @Patch(':id/status')
  @ApiBearerAuth('access-token')
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('delivery-zones:manage')
  updateStatus(
    @CurrentUser() user: AuthUser,
    @Param('id') id: string,
    @Body() dto: UpdateDeliveryZoneStatusDto,
  ) {
    return this.deliveryZonesService.updateStatus(id, dto, user.id);
  }
}
