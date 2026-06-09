import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { StaffPosController } from './staff-pos.controller';
import { StaffPosService } from './staff-pos.service';

@Module({
  imports: [PrismaModule],
  controllers: [StaffPosController],
  providers: [StaffPosService],
})
export class StaffPosModule {}
