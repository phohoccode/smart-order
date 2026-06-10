'use server';

import { API_BASE_URL } from '@/lib/api';
import { getAuthSession } from '@/lib/auth';
import type { AiRecommendationResponse } from './types';

export async function recommendProductAction(message: string) {
  const trimmed = message.trim();
  if (trimmed.length < 3) {
    throw new Error('Vui lòng mô tả món ăn hoặc đồ uống bạn muốn.');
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
    body: JSON.stringify({ message: trimmed }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `Request failed: ${response.status}`);
  }

  return response.json() as Promise<AiRecommendationResponse>;
}

