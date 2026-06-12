import {
  getDeliveryZones as getDeliveryZonesApi,
  getPaginatedDeliveryZones as getPaginatedDeliveryZonesApi,
} from '@/features/customers/api';
import type { DeliveryZone, PaginatedDeliveryZone } from './types';

export function getDeliveryZones(active = 'true'): Promise<DeliveryZone[]> {
  return getDeliveryZonesApi(active);
}

export function getPaginatedDeliveryZones({
  active = 'true',
  limit = 8,
  page = 1,
}: {
  active?: string;
  limit?: number;
  page?: number;
} = {}): Promise<PaginatedDeliveryZone> {
  return getPaginatedDeliveryZonesApi({ active, limit, page });
}
