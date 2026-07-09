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
import {
  ApiBearerAuth,
  ApiCreatedResponse,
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
import { CreateNotificationDto } from './dto/create-notification.dto';
import { QueryNotificationsDto } from './dto/query-notifications.dto';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
@ApiTags('Notifications')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get('my')
  @ApiOkResponse({
    description: 'Danh sách thông báo của người dùng hiện tại.',
  })
  findMine(
    @CurrentUser() user: AuthUser,
    @Query() query: QueryNotificationsDto,
  ) {
    return this.notificationsService.findMine(
      { userId: user.id, role: user.role },
      query,
    );
  }

  @Patch(':id/read')
  @ApiOkResponse({ description: 'Đánh dấu một thông báo đã đọc.' })
  markRead(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.notificationsService.markRead(
      { userId: user.id, role: user.role },
      id,
    );
  }

  @Patch('read-all')
  @ApiOkResponse({ description: 'Đánh dấu tất cả thông báo đã đọc.' })
  markAllRead(@CurrentUser() user: AuthUser) {
    return this.notificationsService.markAllRead({
      userId: user.id,
      role: user.role,
    });
  }

  @Get()
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('notifications:manage')
  findAll(@Query() query: QueryNotificationsDto) {
    return this.notificationsService.findAll(query);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Tạo thông báo in-app.' })
  @UseGuards(PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('notifications:manage')
  create(@Body() dto: CreateNotificationDto) {
    return this.notificationsService.create(dto);
  }
}
