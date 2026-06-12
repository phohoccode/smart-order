import { Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { AttendancesService } from './attendances.service';

@Controller('attendances')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AttendancesController {
  constructor(private readonly attendancesService: AttendancesService) {}

  @Get()
  @Roles(UserRole.ADMIN)
  findAll(@Query('staffId') staffId?: string) {
    return this.attendancesService.findAll(staffId);
  }

  @Get('my')
  @Roles(UserRole.STAFF)
  findMy(
    @CurrentUser() user: AuthUser,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.attendancesService.findMy(user.id, { limit, page });
  }

  @Post('check-in')
  @Roles(UserRole.STAFF)
  checkIn(@CurrentUser() user: AuthUser) {
    return this.attendancesService.checkIn(user.id);
  }

  @Post('check-out')
  @Roles(UserRole.STAFF)
  checkOut(@CurrentUser() user: AuthUser) {
    return this.attendancesService.checkOut(user.id);
  }
}
