import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtAuthModule } from '../auth/jwt-auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { NotificationsController } from './notifications.controller';
import { NotificationsGateway } from './notifications.gateway';
import { NotificationPushService } from './notification-push.service';
import { NotificationsService } from './notifications.service';

@Module({
  imports: [ConfigModule, PrismaModule, JwtAuthModule],
  controllers: [NotificationsController],
  providers: [
    NotificationsGateway,
    NotificationPushService,
    NotificationsService,
  ],
  exports: [NotificationsService],
})
export class NotificationsModule {}
