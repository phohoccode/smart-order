import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CustomersService } from './customers.service';
import { UpdateCustomerVipDto } from './dto/update-customer-vip.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Controller('customers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get('me')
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
  @Roles(UserRole.ADMIN)
  findAll(@Query('vip') vip?: string) {
    return this.customersService.findAll(vip);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN)
  findOne(@Param('id') id: string) {
    return this.customersService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() dto: UpdateCustomerDto) {
    return this.customersService.update(id, dto);
  }

  @Patch(':id/vip')
  @Roles(UserRole.ADMIN)
  updateVip(@Param('id') id: string, @Body() dto: UpdateCustomerVipDto) {
    return this.customersService.updateVip(id, dto);
  }

  @Get(':id/orders')
  @Roles(UserRole.ADMIN)
  findOrders(@Param('id') id: string) {
    return this.customersService.findOrders(id);
  }
}
