import { Module } from '@nestjs/common';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';
import { UploadsModule } from '../uploads/uploads.module';
import { PrismaModule } from '../prisma/prisma.module';
import { BannersController } from './banners.controller';
import { BannersService } from './banners.service';

@Module({
  imports: [PrismaModule, AuditLogsModule, UploadsModule],
  controllers: [BannersController],
  providers: [BannersService],
})
export class BannersModule {}
