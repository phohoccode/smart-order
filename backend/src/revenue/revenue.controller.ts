import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { RevenueRangeQueryDto } from './dto/revenue-range-query.dto';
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
  getSummary(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getSummary(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('daily')
  @ApiOkResponse({ description: 'Doanh thu theo ngày.' })
  getDaily(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getDaily(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('weekly')
  @ApiOkResponse({ description: 'Doanh thu theo tuần.' })
  getWeekly(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getWeekly(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('monthly')
  @ApiOkResponse({ description: 'Doanh thu theo tháng.' })
  getMonthly(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getMonthly(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('yearly')
  @ApiOkResponse({ description: 'Doanh thu theo năm.' })
  getYearly(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getYearly(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('top-products')
  @ApiOkResponse({ description: 'Sản phẩm bán chạy.' })
  getTopProducts(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getTopProducts(
      this.revenueService.parseRange(query.from, query.to),
    );
  }

  @Get('order-stats')
  @ApiOkResponse({ description: 'Thống kê trạng thái đơn hàng.' })
  getOrderStats(@Query() query: RevenueRangeQueryDto) {
    return this.revenueService.getOrderStats(
      this.revenueService.parseRange(query.from, query.to),
    );
  }
}
