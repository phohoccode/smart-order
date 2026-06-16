import { API_BASE_URL, createApiRequestError } from "@/lib/api";

export type ReverseGeocodeResult = {
  district?: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  province?: string;
  ward?: string;
};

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

  return response.json() as Promise<ReverseGeocodeResult>;
}
