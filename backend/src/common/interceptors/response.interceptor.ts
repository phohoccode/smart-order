import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable, map } from 'rxjs';

type PaginationMeta = {
  page?: number;
  limit?: number;
  total?: number;
  totalItems?: number;
  totalPages?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  [key: string]: unknown;
};

type ApiResponse = {
  success: true;
  message: string;
  data: unknown;
  meta?: PaginationMeta;
  timestamp: string;
  path: string;
  [key: string]: unknown;
};

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordHash',
  'accessTokenId',
  'tokenHash',
  'googleAccessToken',
  'secret',
  'checksum',
  'otp',
  'resetToken',
]);

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse> {
    const request = context.switchToHttp().getRequest<Request>();

    return next.handle().pipe(
      map((data) => {
        const normalizedData = this.withPaginationFlags(data);
        const paginatedItems = this.extractPaginationItems(normalizedData);
        const response: ApiResponse = {
          success: true,
          message: this.resolveMessage(request.method, normalizedData),
          data: this.sanitize(paginatedItems ?? normalizedData),
          timestamp: new Date().toISOString(),
          path: request.originalUrl || request.url,
        };
        const meta = this.extractPaginationMeta(normalizedData);

        if (meta) {
          response.meta = meta;
        }

        const extras = this.extractPaginationExtras(normalizedData);
        for (const [key, value] of Object.entries(extras)) {
          response[key] = this.sanitize(value);
        }

        return response;
      }),
    );
  }

  private resolveMessage(method: string, data?: T) {
    if (data && typeof data === 'object' && 'message' in data) {
      const message = (data as { message?: unknown }).message;
      if (typeof message === 'string' && message.trim()) {
        return message;
      }
    }

    switch (method.toUpperCase()) {
      case 'POST':
        return 'Tạo dữ liệu thành công.';
      case 'PATCH':
      case 'PUT':
        return 'Cập nhật dữ liệu thành công.';
      case 'DELETE':
        return 'Xóa dữ liệu thành công.';
      case 'GET':
      default:
        return 'Lấy dữ liệu thành công.';
    }
  }

  private withPaginationFlags(data: T): T {
    const meta = this.extractPaginationMeta(data);

    if (!meta || !data || typeof data !== 'object' || !('meta' in data)) {
      return data;
    }

    return {
      ...(data as T & { meta?: PaginationMeta }),
      meta,
    };
  }

  private extractPaginationMeta(data: T): PaginationMeta | undefined {
    if (!data || typeof data !== 'object') {
      return undefined;
    }

    const value = data as PaginationMeta & { meta?: PaginationMeta };
    const meta = 'meta' in value ? value.meta : value;

    if (
      !meta ||
      typeof meta.page !== 'number' ||
      typeof meta.limit !== 'number' ||
      typeof (meta.total ?? meta.totalItems) !== 'number' ||
      typeof meta.totalPages !== 'number'
    ) {
      return undefined;
    }

    const totalItems = meta.totalItems ?? meta.total ?? 0;
    const extras = this.extractPaginationExtras(data);

    return {
      ...meta,
      ...extras,
      total: meta.total ?? totalItems,
      totalItems,
      hasNext: meta.hasNext ?? meta.page < meta.totalPages,
      hasPrevious: meta.hasPrevious ?? meta.page > 1,
    };
  }

  private extractPaginationItems(data: T): unknown[] | undefined {
    if (!data || typeof data !== 'object' || !('items' in data)) {
      return undefined;
    }

    const items = (data as { items?: unknown }).items;
    return Array.isArray(items) ? items : undefined;
  }

  private extractPaginationExtras(data: T): Record<string, unknown> {
    if (!data || typeof data !== 'object' || !('items' in data)) {
      return {};
    }

    const reservedKeys = new Set([
      'items',
      'meta',
      'page',
      'limit',
      'total',
      'totalItems',
      'totalPages',
      'hasNext',
      'hasPrevious',
    ]);
    const extras: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(data)) {
      if (!reservedKeys.has(key)) {
        extras[key] = value;
      }
    }

    return extras;
  }

  private sanitize(value: unknown): unknown {
    return sanitizeSensitiveData(value);
  }
}

function sanitizeSensitiveData(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeSensitiveData(item));
  }

  if (!value || typeof value !== 'object' || value instanceof Date) {
    return value;
  }

  const prototype = Object.getPrototypeOf(value) as object | null;
  if (prototype && prototype !== Object.prototype) {
    return value;
  }

  const record = value as Record<string, unknown>;
  const output: Record<string, unknown> = {};

  for (const [key, nestedValue] of Object.entries(record)) {
    if (SENSITIVE_KEYS.has(key)) continue;
    output[key] = sanitizeSensitiveData(nestedValue);
  }

  return output;
}
