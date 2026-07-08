import { apiFetch } from "@/lib/api";

export type ReverseGeocodeResult = {
  district?: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  matchedDeliveryZone: {
    id: string;
    name: string;
    fee: number;
    distanceKm: number;
    radiusKm: number;
  } | null;
  province?: string;
  ward?: string;
};

export type GeocodeResult = {
  formattedAddress: string;
  latitude: number;
  longitude: number;
};

export async function geocodeAddress(address: string) {
  return apiFetch<GeocodeResult>("/locations/geocode", {
    method: "POST",
    body: JSON.stringify({ address }),
  });
}

export async function reverseGeocodeLocation({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  return apiFetch<ReverseGeocodeResult>("/locations/reverse-geocode", {
    method: "POST",
    body: JSON.stringify({ latitude, longitude }),
  });
}
