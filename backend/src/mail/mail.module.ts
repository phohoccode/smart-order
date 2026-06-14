import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '../prisma/prisma.module';
import { SettingsModule } from '../settings/settings.module';
import { MailService } from './mail.service';

@Module({
  imports: [ConfigModule, PrismaModule, SettingsModule],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
