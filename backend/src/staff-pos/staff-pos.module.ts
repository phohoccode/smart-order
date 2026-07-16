import { Module } from '@nestjs/common';
import { OrdersRealtimeModule } from '../orders/orders-realtime.module';
import { PaymentsModule } from '../payments/payments.module';
import { PrismaModule } from '../prisma/prisma.module';
import { SettingsModule } from '../settings/settings.module';
import { StaffPosController } from './staff-pos.controller';
import { StaffPosService } from './staff-pos.service';

@Module({
  imports: [PrismaModule, SettingsModule, PaymentsModule, OrdersRealtimeModule],
  controllers: [StaffPosController],
  providers: [StaffPosService],
})
export class StaffPosModule {}
