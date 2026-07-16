'use server';

import { apiFetch } from '@/lib/api';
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
    return {
      products: [],
      reply: 'Vui lòng mô tả món ăn hoặc đồ uống bạn muốn rõ hơn.',
    } satisfies AiRecommendationResponse;
  }

  const session = await getAuthSession();
  return apiFetch<AiRecommendationResponse>('/ai/recommend-products', {
    method: 'POST',
    headers: {
      ...(session?.accessToken
        ? { Authorization: `Bearer ${session.accessToken}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });
}
