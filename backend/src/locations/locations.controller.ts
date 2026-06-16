import { Body, Controller, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { GeocodeDto } from './dto/geocode.dto';
import { ReverseGeocodeDto } from './dto/reverse-geocode.dto';
import { LocationsService } from './locations.service';

@Controller('locations')
@ApiTags('Locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post('reverse-geocode')
  @ApiOkResponse({
    description: 'Chuyển tọa độ thành địa chỉ và match khu vực giao hàng.',
  })
  @ApiBadRequestResponse({
    description: 'Không thể chuyển vị trí thành địa chỉ.',
  })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  reverseGeocode(@Body() dto: ReverseGeocodeDto) {
    return this.locationsService.reverseGeocode(dto.latitude, dto.longitude);
  }

  @Post('geocode')
  @ApiOkResponse({ description: 'Lấy tọa độ từ địa chỉ.' })
  @ApiBadRequestResponse({ description: 'Không tìm thấy tọa độ từ địa chỉ.' })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  geocode(@Body() dto: GeocodeDto) {
    return this.locationsService.geocode(dto.address);
  }
}
