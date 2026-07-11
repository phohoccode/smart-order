import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtAuthModule } from '../auth/jwt-auth.module';
import { PrismaModule } from '../prisma/prisma.module';
import { OrdersGateway } from './orders.gateway';

@Module({
  imports: [ConfigModule, JwtAuthModule, PrismaModule],
  providers: [OrdersGateway],
  exports: [OrdersGateway],
})
export class OrdersRealtimeModule {}
