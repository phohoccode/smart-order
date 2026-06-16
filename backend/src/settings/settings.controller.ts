import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { SettingsService } from './settings.service';

@Controller('settings')
@ApiTags('Settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('public')
  @ApiOkResponse({ description: 'Cài đặt công khai của hệ thống.' })
  findPublic() {
    return this.settingsService.findPublic();
  }

  @Get()
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Toàn bộ cài đặt hệ thống.' })
  @ApiForbiddenResponse({ description: 'Chỉ admin được truy cập.' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.settingsService.findAll();
  }

  @Patch()
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Cập nhật cài đặt hệ thống.' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@CurrentUser() user: AuthUser, @Body() dto: UpdateSettingsDto) {
    return this.settingsService.update(dto, user.id);
  }
}
