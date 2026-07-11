import { Module } from '@nestjs/common';
import { PaymentsModule } from '../payments/payments.module';
import { PrismaModule } from '../prisma/prisma.module';
import { SettingsModule } from '../settings/settings.module';
import { StaffPosController } from './staff-pos.controller';
import { StaffPosService } from './staff-pos.service';

@Module({
  imports: [PrismaModule, SettingsModule, PaymentsModule],
  controllers: [StaffPosController],
  providers: [StaffPosService],
})
export class StaffPosModule {}
