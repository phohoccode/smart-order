import { Body, Controller, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ReverseGeocodeDto } from './dto/reverse-geocode.dto';
import { LocationsService } from './locations.service';

@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post('reverse-geocode')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  reverseGeocode(@Body() dto: ReverseGeocodeDto) {
    return this.locationsService.reverseGeocode(dto.latitude, dto.longitude);
  }
}
