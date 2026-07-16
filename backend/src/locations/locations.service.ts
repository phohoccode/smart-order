import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';
import { SettingsService } from '../settings/settings.service';
import { TtlLruCache } from '../common/cache/ttl-lru-cache';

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

type NominatimSearchResponse = Array<{
  display_name?: string;
  lat?: string;
  lon?: string;
}>;

type LocationResult = {
  district?: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  province?: string;
  ward?: string;
};

type MatchedDeliveryZone = {
  id: string;
  name: string;
  fee: number;
  distanceKm: number;
  radiusKm: number;
};

function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const earthRadiusKm = 6371;
  const toRad = (value: number) => (value * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

@Injectable()
export class LocationsService {
  private readonly reverseCache = new TtlLruCache<string, LocationResult>(
    500,
    15 * 60_000,
  );
  private readonly geocodeCache = new TtlLruCache<string, LocationResult>(
    500,
    15 * 60_000,
  );

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly settingsService: SettingsService,
  ) {}

  async reverseGeocode(latitude: number, longitude: number) {
    const cacheKey = `${latitude.toFixed(5)},${longitude.toFixed(5)}`;
    const cached = this.reverseCache.get(cacheKey);
    const location =
      cached ?? (await this.fetchReverseGeocode(latitude, longitude));
    if (!cached) this.reverseCache.set(cacheKey, location);

    return {
      ...location,
      matchedDeliveryZone: await this.findMatchedDeliveryZone(
        latitude,
        longitude,
      ),
    };
  }

  private async fetchReverseGeocode(latitude: number, longitude: number) {
    try {
      const response = await axios.get<NominatimReverseResponse>(
        'https://nominatim.openstreetmap.org/reverse',
        {
          headers: {
            'User-Agent': await this.getUserAgent(),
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
        throw new Error('Missing formatted address.');
      }

      return {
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
    } catch {
      throw new BadRequestException(
        'Không thể chuyển vị trí thành địa chỉ. Vui lòng nhập thủ công.',
      );
    }
  }

  private async findMatchedDeliveryZone(
    latitude: number,
    longitude: number,
  ): Promise<MatchedDeliveryZone | null> {
    const { defaultDeliveryFee } = await this.settingsService.findPublic();
    const zones = await this.prisma.deliveryZone.findMany({
      where: {
        deletedAt: null,
        isActive: true,
        latitude: { not: null },
        longitude: { not: null },
        radiusKm: { not: null },
      },
    });

    const matches = zones
      .map((zone) => {
        const distanceKm = getDistanceKm(
          latitude,
          longitude,
          Number(zone.latitude),
          Number(zone.longitude),
        );

        return {
          id: zone.id,
          name: zone.name,
          fee:
            zone.deliveryFee === null
              ? defaultDeliveryFee
              : Number(zone.deliveryFee),
          distanceKm: Number(distanceKm.toFixed(2)),
          radiusKm: Number(zone.radiusKm),
        };
      })
      .filter((zone) => zone.distanceKm <= zone.radiusKm)
      .sort((a, b) => a.distanceKm - b.distanceKm);

    return matches[0] ?? null;
  }

  async geocode(address: string) {
    const normalizedAddress = address.trim();
    if (!normalizedAddress) {
      throw new BadRequestException('Vui lòng nhập địa chỉ cần lấy tọa độ.');
    }

    const cacheKey = normalizedAddress.toLowerCase();
    const cached = this.geocodeCache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await axios.get<NominatimSearchResponse>(
        'https://nominatim.openstreetmap.org/search',
        {
          headers: {
            'User-Agent': await this.getUserAgent(),
          },
          params: {
            'accept-language': 'vi',
            format: 'jsonv2',
            limit: 1,
            q: normalizedAddress,
          },
          timeout: 5000,
        },
      );

      const match = response.data[0];
      const latitude = Number(match?.lat);
      const longitude = Number(match?.lon);
      const formattedAddress = match?.display_name?.trim();

      if (
        !match ||
        !formattedAddress ||
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude)
      ) {
        throw new BadRequestException(
          'Không tìm thấy tọa độ từ địa chỉ đã nhập.',
        );
      }

      const result = {
        formattedAddress,
        latitude,
        longitude,
      };

      this.geocodeCache.set(cacheKey, result);
      return result;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new BadRequestException(
        'Không tìm thấy tọa độ từ địa chỉ đã nhập.',
      );
    }
  }

  private async getUserAgent() {
    const settings = await this.settingsService.findPublic().catch(() => null);
    const contactEmail =
      this.config.get<string>('NOMINATIM_CONTACT_EMAIL') ||
      settings?.storeEmail ||
      'your-email@example.com';

    return `SmartOrder/1.0 (contact: ${contactEmail})`;
  }
}
