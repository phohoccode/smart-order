import { Module } from '@nestjs/common';
import { SettingsModule } from '../settings/settings.module';
import { LocationsController } from './locations.controller';
import { LocationsService } from './locations.service';

@Module({
  imports: [SettingsModule],
  controllers: [LocationsController],
  providers: [LocationsService],
})
export class LocationsModule {}
