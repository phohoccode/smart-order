import axios from 'axios';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly payload?: unknown,
  ) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

export type ApiEnvelope<T> = {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
  statusCode?: number;
  timestamp?: string;
  path?: string;
};

export function unwrapApiResponse<T>(payload: unknown): T {
  if (
    payload &&
    typeof payload === 'object' &&
    'success' in payload &&
    'data' in payload
  ) {
    return (payload as ApiEnvelope<T>).data as T;
  }

  return payload as T;
}

export async function readApiResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json()) as unknown;
  return unwrapApiResponse<T>(payload);
}

function getMessageFromPayload(payload: unknown, fallback: string) {
  if (typeof payload === 'string') return payload || fallback;

  if (payload && typeof payload === 'object' && 'message' in payload) {
    const message = (payload as { message?: unknown }).message;

    if (Array.isArray(message)) return message.join(', ');
    if (typeof message === 'string') return message;
  }

  if (payload && typeof payload === 'object' && 'errors' in payload) {
    const errors = (payload as { errors?: unknown }).errors;
    if (Array.isArray(errors)) return errors.map(String).join(', ');
  }

  return fallback;
}

export async function createApiRequestError(response: Response) {
  const fallback = `Request failed: ${response.status}`;
  const contentType = response.headers.get('content-type') ?? '';

  try {
    if (contentType.includes('application/json')) {
      const payload = await response.json();
      return new ApiRequestError(
        getMessageFromPayload(payload, fallback),
        response.status,
        payload,
      );
    }

    const message = await response.text();
    return new ApiRequestError(message || fallback, response.status, message);
  } catch {
    return new ApiRequestError(fallback, response.status);
  }
}

export function isForbiddenApiError(error: unknown) {
  return error instanceof ApiRequestError && error.status === 403;
}
