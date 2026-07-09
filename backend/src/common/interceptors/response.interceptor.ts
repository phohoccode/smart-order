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
};

type ApiResponse<T> = {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
  timestamp: string;
  path: string;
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
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const request = context.switchToHttp().getRequest<Request>();

    return next.handle().pipe(
      map((data) => {
        const normalizedData = this.withPaginationFlags(data);
        const response: ApiResponse<T> = {
          success: true,
          message: this.resolveMessage(request.method),
          data: this.sanitize(normalizedData),
          timestamp: new Date().toISOString(),
          path: request.originalUrl || request.url,
        };
        const meta = this.extractPaginationMeta(normalizedData);

        if (meta) {
          response.meta = meta;
        }

        return response;
      }),
    );
  }

  private resolveMessage(method: string) {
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

    return {
      ...meta,
      total: meta.total ?? totalItems,
      totalItems,
      hasNext: meta.hasNext ?? meta.page < meta.totalPages,
      hasPrevious: meta.hasPrevious ?? meta.page > 1,
    };
  }

  private sanitize(value: T): T {
    return sanitizeSensitiveData(value) as T;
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
