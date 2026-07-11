import { Module } from '@nestjs/common';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';
import { MailModule } from '../mail/mail.module';
import { PrismaModule } from '../prisma/prisma.module';
import { PromotionsModule } from '../promotions/promotions.module';
import { SettingsModule } from '../settings/settings.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { OrdersController } from './orders.controller';
import { OrdersRealtimeModule } from './orders-realtime.module';
import { OrdersService } from './orders.service';

@Module({
  imports: [
    PrismaModule,
    PromotionsModule,
    MailModule,
    AuditLogsModule,
    SettingsModule,
    NotificationsModule,
    OrdersRealtimeModule,
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
