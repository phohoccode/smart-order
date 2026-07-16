import axios from "axios";

function resolveApiBaseUrl() {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_API_URL is required in production.");
    }
    return "http://localhost:3001";
  }

  const url = new URL(configured);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_API_URL must use HTTP or HTTPS.");
  }
  return configured.replace(/\/$/, "");
}

export const API_BASE_URL = resolveApiBaseUrl();

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export type ApiErrorKind =
  | "validation"
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "conflict"
  | "rate_limit"
  | "timeout"
  | "server"
  | "network"
  | "unknown";

export type ApiResult<T> =
  | { success: true; data: T; status: number; payload?: unknown }
  | {
      success: false;
      error: ApiRequestError;
      kind: ApiErrorKind;
      message: string;
      payload?: unknown;
      status: number;
    };

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly payload?: unknown,
    public readonly kind: ApiErrorKind = getApiErrorKind(status),
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export type ApiMeta = {
  hasNext?: boolean;
  hasPrevious?: boolean;
  limit?: number;
  page?: number;
  total?: number;
  totalItems?: number;
  totalPages?: number;
  [key: string]: unknown;
};

export type ApiEnvelope<T> = {
  success: boolean;
  message?: string | string[];
  data?: T;
  errors?: string[];
  errorCode?: string;
  meta?: ApiMeta;
  statusCode?: number;
  timestamp?: string;
  path?: string;
  [key: string]: unknown;
};

export type PaginatedResponse<T> = {
  items: T[];
  meta: ApiMeta;
  [key: string]: unknown;
};

export function toArrayData<T>(
  value: PaginatedResponse<T> | T[] | null | undefined,
): T[] {
  if (Array.isArray(value)) return value;
  if (value && Array.isArray(value.items)) return value.items;
  return [];
}

export function getApiErrorKind(status: number): ApiErrorKind {
  if (status === 400 || status === 422) return "validation";
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 409) return "conflict";
  if (status === 429) return "rate_limit";
  if (status === 408) return "timeout";
  if (status >= 500 && status <= 599) return "server";
  return "unknown";
}

export function getDefaultApiErrorMessage(status: number) {
  switch (getApiErrorKind(status)) {
    case "validation":
      return "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.";
    case "unauthorized":
      return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
    case "forbidden":
      return "Bạn không có quyền thực hiện chức năng này.";
    case "not_found":
      return "Dữ liệu không tồn tại.";
    case "conflict":
      return "Dữ liệu đã tồn tại hoặc đã thay đổi. Vui lòng kiểm tra lại.";
    case "rate_limit":
      return "Bạn thao tác quá nhanh. Vui lòng thử lại sau.";
    case "timeout":
      return "Máy chủ phản hồi quá chậm. Vui lòng thử lại.";
    case "server":
      return "Hệ thống đang gặp sự cố. Vui lòng thử lại sau.";
    default:
      return "Không thể thực hiện thao tác.";
  }
}

export function unwrapApiResponse<T>(payload: unknown): T {
  if (
    payload &&
    typeof payload === "object" &&
    "success" in payload &&
    "data" in payload
  ) {
    const envelope = payload as ApiEnvelope<unknown>;

    if (envelope.meta && Array.isArray(envelope.data)) {
      return normalizePaginatedEnvelope(envelope) as T;
    }

    if (Array.isArray(envelope.data)) {
      const extras = extractEnvelopeExtras(envelope);

      if (Object.keys(extras).length) {
        return {
          items: envelope.data,
          ...extras,
        } as T;
      }
    }

    return envelope.data as T;
  }

  return payload as T;
}

function normalizePaginatedEnvelope<T>(
  envelope: ApiEnvelope<unknown>,
): PaginatedResponse<T> {
  const extras = extractEnvelopeExtras(envelope);

  return {
    items: envelope.data as T[],
    meta: envelope.meta ?? {},
    ...extras,
  };
}

function extractEnvelopeExtras(envelope: ApiEnvelope<unknown>) {
  const reservedKeys = new Set([
    "success",
    "message",
    "data",
    "errors",
    "errorCode",
    "meta",
    "statusCode",
    "timestamp",
    "path",
  ]);
  const extras: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(envelope)) {
    if (!reservedKeys.has(key)) extras[key] = value;
  }

  return extras;
}

export async function readApiResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) return undefined as T;
  const payload = (await response.json()) as unknown;
  return unwrapApiResponse<T>(payload);
}

function getMessageFromPayload(payload: unknown, fallback: string) {
  if (typeof payload === "string") return payload || fallback;

  if (payload && typeof payload === "object" && "message" in payload) {
    const message = (payload as { message?: unknown }).message;

    if (Array.isArray(message)) return message.map(String).join(", ");
    if (typeof message === "string") return message;
  }

  if (payload && typeof payload === "object" && "errors" in payload) {
    const errors = (payload as { errors?: unknown }).errors;
    if (Array.isArray(errors)) return errors.map(String).join(", ");
  }

  return fallback;
}

async function readResponsePayload(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  try {
    if (contentType.includes("application/json")) {
      return await response.json();
    }

    return await response.text();
  } catch {
    return null;
  }
}

export async function createApiRequestError(response: Response) {
  const payload = await readResponsePayload(response);
  const fallback = getDefaultApiErrorMessage(response.status);
  const backendMessage = getMessageFromPayload(payload, fallback);

  return new ApiRequestError(
    normalizeApiMessage(backendMessage, response.status),
    response.status,
    payload,
    getApiErrorKind(response.status),
  );
}

function dispatchAuthExpired(message: string) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("smartorder:auth-expired", {
      detail: { message },
    }),
  );
}

function isTimeoutError(error: unknown) {
  return error instanceof DOMException && error.name === "TimeoutError";
}

export async function apiFetchResult<T>(
  path: string,
  init?: RequestInit,
): Promise<ApiResult<T>> {
  try {
    const isFormData =
      typeof FormData !== "undefined" && init?.body instanceof FormData;
    const headers = new Headers(init?.headers);

    if (!isFormData && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      ...init,
      headers,
      signal: init?.signal ?? AbortSignal.timeout(30_000),
    });

    if (!response.ok) {
      const error = await createApiRequestError(response);
      if (error.status === 401) dispatchAuthExpired(error.message);

      return {
        success: false,
        error,
        kind: error.kind,
        message: error.message,
        payload: error.payload,
        status: error.status,
      };
    }

    return {
      success: true,
      data: await readApiResponse<T>(response),
      status: response.status,
    };
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return {
        success: false,
        error,
        kind: error.kind,
        message: error.message,
        payload: error.payload,
        status: error.status,
      };
    }

    const timeout = isTimeoutError(error);
    const networkError = new ApiRequestError(
      timeout
        ? getDefaultApiErrorMessage(408)
        : "Không thể kết nối tới máy chủ. Vui lòng thử lại.",
      timeout ? 408 : 0,
      error,
      timeout ? "timeout" : "network",
    );

    return {
      success: false,
      error: networkError,
      kind: networkError.kind,
      message: networkError.message,
      payload: error,
      status: networkError.status,
    };
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const result = await apiFetchResult<T>(path, init);

  if (result.success) return result.data;

  throw result.error;
}

export function normalizeApiMessage(message: string, status?: number) {
  const trimmed = message.trim();

  if (status === 401) {
    return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
  }

  if (status === 403) {
    return "Bạn không có quyền thực hiện chức năng này.";
  }

  if (status === 404) {
    return "Dữ liệu không tồn tại.";
  }

  if (status === 409) {
    return "Dữ liệu đã tồn tại hoặc đã thay đổi. Vui lòng kiểm tra lại.";
  }

  if (status === 429) {
    return "Bạn thao tác quá nhanh. Vui lòng thử lại sau.";
  }

  if (status === 408) {
    return getDefaultApiErrorMessage(408);
  }

  if (typeof status === "number" && status >= 500) {
    return "Hệ thống đang gặp sự cố. Vui lòng thử lại sau.";
  }

  return trimmed || getDefaultApiErrorMessage(status ?? 0);
}

export function isApiRequestError(error: unknown): error is ApiRequestError {
  return error instanceof ApiRequestError;
}

export function getApiErrorCode(error: unknown) {
  if (!(error instanceof ApiRequestError)) return null;
  const payload = error.payload;
  if (!payload || typeof payload !== "object") return null;

  const errorCode = (payload as { errorCode?: unknown }).errorCode;
  return typeof errorCode === "string" ? errorCode : null;
}

export function isUnauthorizedApiError(error: unknown) {
  return error instanceof ApiRequestError && error.status === 401;
}

export function isForbiddenApiError(error: unknown) {
  return error instanceof ApiRequestError && error.status === 403;
}

export function isNotFoundApiError(error: unknown) {
  return error instanceof ApiRequestError && error.status === 404;
}
