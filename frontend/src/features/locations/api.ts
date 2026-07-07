import { API_BASE_URL, createApiRequestError, readApiResponse } from "@/lib/api";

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
  const response = await fetch(`${API_BASE_URL}/locations/geocode`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ address }),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<GeocodeResult>(response);
}

export async function reverseGeocodeLocation({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const response = await fetch(`${API_BASE_URL}/locations/reverse-geocode`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ latitude, longitude }),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<ReverseGeocodeResult>(response);
}
