'use server';

import { API_BASE_URL, createApiRequestError, readApiResponse } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type {
  AiRecommendationRequest,
  AiRecommendationResponse,
} from './types';

export async function recommendProductAction(
  input: string | AiRecommendationRequest,
) {
  const payload =
    typeof input === 'string'
      ? { message: input.trim() }
      : { ...input, message: input.message.trim() };

  if (payload.message.length < 3) {
    throw new Error('Vui lÃ²ng mÃ´ táº£ mÃ³n Äƒn hoáº·c Ä‘á»“ uá»‘ng báº¡n muá»‘n.');
  }

  const session = await getAuthSession();
  const response = await fetch(`${API_BASE_URL}/ai/recommend-products`, {
    method: 'POST',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw await createApiRequestError(response);
  }

  return readApiResponse<AiRecommendationResponse>(response);
}
