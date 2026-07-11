import { Module } from '@nestjs/common';
import { MailModule } from '../mail/mail.module';
import { ConfigModule } from '@nestjs/config';
import { JwtAuthModule } from '../auth/jwt-auth.module';
import { OrdersRealtimeModule } from '../orders/orders-realtime.module';
import { PrismaModule } from '../prisma/prisma.module';
import { SettingsModule } from '../settings/settings.module';
import { PaymentsController } from './payments.controller';
import { PaymentsGateway } from './payments.gateway';
import { PaymentsService } from './payments.service';

@Module({
  imports: [
    ConfigModule,
    PrismaModule,
    MailModule,
    SettingsModule,
    JwtAuthModule,
    OrdersRealtimeModule,
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService, PaymentsGateway],
  exports: [PaymentsService],
})
export class PaymentsModule {}
