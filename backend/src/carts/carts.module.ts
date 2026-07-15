import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { CartsController } from './carts.controller';
import { CartsService } from './carts.service';
import { CartSessionService } from './cart-session.service';

@Module({
  imports: [PrismaModule],
  controllers: [CartsController],
  providers: [CartsService, CartSessionService],
})
export class CartsModule {}
