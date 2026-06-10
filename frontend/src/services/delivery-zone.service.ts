import { getDeliveryZones as getDeliveryZonesApi } from '@/features/customers/api';
import type { DeliveryZone } from './types';

export function getDeliveryZones(active = 'true'): Promise<DeliveryZone[]> {
  return getDeliveryZonesApi(active);
}