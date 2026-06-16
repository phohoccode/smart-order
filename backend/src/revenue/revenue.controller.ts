import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { RevenueService } from './revenue.service';

@Controller('revenue')
@ApiTags('Revenue')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
@Roles(UserRole.ADMIN, UserRole.STAFF)
@Permissions('revenue:view')
export class RevenueController {
  constructor(private readonly revenueService: RevenueService) {}

  @Get('summary')
  @ApiOkResponse({ description: 'Tổng quan doanh thu.' })
  getSummary(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getSummary(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('daily')
  getDaily(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getDaily(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('weekly')
  getWeekly(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getWeekly(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('monthly')
  getMonthly(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getMonthly(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('yearly')
  getYearly(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getYearly(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('top-products')
  getTopProducts(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getTopProducts(
      this.revenueService.parseRange(from, to),
    );
  }

  @Get('order-stats')
  getOrderStats(@Query('from') from?: string, @Query('to') to?: string) {
    return this.revenueService.getOrderStats(
      this.revenueService.parseRange(from, to),
    );
  }
}
