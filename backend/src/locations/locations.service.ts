import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { SettingsService } from '../settings/settings.service';

type NominatimReverseResponse = {
  display_name?: string;
  lat?: string;
  lon?: string;
  address?: {
    city?: string;
    county?: string;
    municipality?: string;
    province?: string;
    state?: string;
    suburb?: string;
    town?: string;
    village?: string;
  };
};

@Injectable()
export class LocationsService {
  private readonly cache = new Map<
    string,
    {
      district?: string;
      formattedAddress: string;
      latitude: number;
      longitude: number;
      province?: string;
      ward?: string;
    }
  >();

  constructor(
    private readonly config: ConfigService,
    private readonly settingsService: SettingsService,
  ) {}

  async reverseGeocode(latitude: number, longitude: number) {
    const cacheKey = `${latitude.toFixed(5)},${longitude.toFixed(5)}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const settings = await this.settingsService.findPublic().catch(() => null);
    const contactEmail =
      this.config.get<string>('NOMINATIM_CONTACT_EMAIL') ||
      settings?.storeEmail ||
      'support@example.com';
    const userAgent = `SmartOrder/1.0 (contact: ${contactEmail})`;

    try {
      const response = await axios.get<NominatimReverseResponse>(
        'https://nominatim.openstreetmap.org/reverse',
        {
          headers: {
            'User-Agent': userAgent,
          },
          params: {
            'accept-language': 'vi',
            format: 'jsonv2',
            lat: latitude,
            lon: longitude,
          },
          timeout: 5000,
        },
      );

      const data = response.data;
      const formattedAddress = data.display_name?.trim();
      if (!formattedAddress) {
        throw new BadRequestException(
          'Không tìm thấy địa chỉ từ vị trí hiện tại.',
        );
      }

      const result = {
        district:
          data.address?.county ||
          data.address?.municipality ||
          data.address?.city ||
          data.address?.town,
        formattedAddress,
        latitude,
        longitude,
        province: data.address?.province || data.address?.state,
        ward: data.address?.suburb || data.address?.village,
      };

      this.cache.set(cacheKey, result);
      return result;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new BadRequestException(
        'Không thể chuyển vị trí thành địa chỉ. Vui lòng nhập thủ công.',
      );
    }
  }
}
