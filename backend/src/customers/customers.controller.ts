import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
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
import { CustomersService } from './customers.service';
import { QueryCustomersDto } from './dto/query-customers.dto';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Controller('customers')
@ApiTags('Customers')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get('me')
  @ApiOkResponse({ description: 'Hồ sơ khách hàng hiện tại.' })
  @Roles(UserRole.CUSTOMER)
  findMe(@CurrentUser() user: AuthUser) {
    return this.customersService.findMe(user.id);
  }

  @Patch('me')
  @Roles(UserRole.CUSTOMER)
  updateMe(@CurrentUser() user: AuthUser, @Body() dto: UpdateCustomerDto) {
    return this.customersService.updateMe(user.id, dto);
  }

  @Get()
  @ApiOkResponse({ description: 'Danh sách khách hàng.' })
  @ApiForbiddenResponse({ description: 'Không có quyền quản lý khách hàng.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('customers:manage')
  findAll(@Query() query: QueryCustomersDto) {
    return this.customersService.findAll(query);
  }

  @Get(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('customers:manage')
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('customers:manage')
  update(@Param('id') id: string, @Body() dto: UpdateCustomerDto) {
    return this.customersService.update(id, dto);
  }

  @Patch(':id/vip')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('customers:manage')
  updateVip(@Param('id') id: string, @Body() dto: UpdateCustomerVipDto) {
    return this.customersService.updateVip(id, dto);
  }

  @Get(':id/orders')
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('customers:manage')
  findOrders(@Param('id') id: string) {
    return this.customersService.findOrders(id);
  }
}
