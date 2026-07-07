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
  totalPages?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
};

type ApiResponse<T> = {
  success: true;
  message: string;
  data: T;
  timestamp: string;
  path: string;
};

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
      map((data) => ({
        success: true,
        message: this.resolveMessage(request.method),
        data: this.withPaginationFlags(data),
        timestamp: new Date().toISOString(),
        path: request.originalUrl || request.url,
      })),
    );
  }

  private resolveMessage(method: string) {
    switch (method.toUpperCase()) {
      case 'POST':
        return 'Tạo dữ liệu thành công';
      case 'PATCH':
      case 'PUT':
        return 'Cập nhật dữ liệu thành công';
      case 'DELETE':
        return 'Xóa dữ liệu thành công';
      case 'GET':
      default:
        return 'Lấy dữ liệu thành công';
    }
  }

  private withPaginationFlags(data: T): T {
    if (!data || typeof data !== 'object' || !('meta' in data)) {
      return data;
    }

    const value = data as T & { meta?: PaginationMeta };
    const meta = value.meta;

    if (
      !meta ||
      typeof meta.page !== 'number' ||
      typeof meta.limit !== 'number' ||
      typeof meta.total !== 'number' ||
      typeof meta.totalPages !== 'number'
    ) {
      return data;
    }

    return {
      ...value,
      meta: {
        ...meta,
        hasNext: meta.page < meta.totalPages,
        hasPrevious: meta.page > 1,
      },
    };
  }
}
