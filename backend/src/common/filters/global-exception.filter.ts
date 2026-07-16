import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

const HTTP_STATUS = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

type ErrorResponse = {
  success: false;
  message: string;
  errorCode: string;
  errors: string[];
  statusCode: number;
  timestamp: string;
  path: string;
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const prismaError = this.resolvePrismaError(exception);
    const statusCode: number =
      prismaError?.statusCode ??
      (exception instanceof HttpException
        ? exception.getStatus()
        : HTTP_STATUS.INTERNAL_SERVER_ERROR);
    const payload =
      prismaError?.message ??
      (exception instanceof HttpException ? exception.getResponse() : null);
    const errors = this.resolveErrors(payload);
    const fallbackMessage =
      statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR
        ? 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.'
        : this.resolveDefaultMessage(statusCode);
    const message = errors[0] ?? fallbackMessage;
    const body: ErrorResponse = {
      success: false,
      message,
      errorCode:
        prismaError?.errorCode ??
        this.resolvePayloadErrorCode(payload) ??
        this.resolveErrorCode(statusCode),
      errors,
      statusCode,
      timestamp: new Date().toISOString(),
      path: request.originalUrl || request.url,
    };

    if (statusCode >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        `${request.method} ${request.originalUrl || request.url} ${statusCode}`,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else {
      this.logger.warn(
        `${request.method} ${request.originalUrl || request.url} ${statusCode}: ${body.message}`,
      );
    }

    response.status(statusCode).json(body);
  }

  private resolveErrors(payload: unknown): string[] {
    if (!payload) return [];
    if (typeof payload === 'string') return [payload];
    if (typeof payload !== 'object') return [];

    const message = (payload as { message?: unknown }).message;
    if (Array.isArray(message)) return message.map((item) => String(item));
    if (typeof message === 'string') return [message];

    const error = (payload as { error?: unknown }).error;
    return typeof error === 'string' ? [error] : [];
  }

  private resolveErrorCode(statusCode: number) {
    switch (statusCode) {
      case HTTP_STATUS.BAD_REQUEST:
        return 'BAD_REQUEST';
      case HTTP_STATUS.UNAUTHORIZED:
        return 'UNAUTHORIZED';
      case HTTP_STATUS.FORBIDDEN:
        return 'FORBIDDEN';
      case HTTP_STATUS.NOT_FOUND:
        return 'NOT_FOUND';
      case HTTP_STATUS.CONFLICT:
        return 'CONFLICT';
      case HTTP_STATUS.UNPROCESSABLE_ENTITY:
        return 'VALIDATION_ERROR';
      case HTTP_STATUS.TOO_MANY_REQUESTS:
        return 'RATE_LIMITED';
      default:
        return statusCode >= HTTP_STATUS.INTERNAL_SERVER_ERROR
          ? 'INTERNAL_SERVER_ERROR'
          : 'HTTP_ERROR';
    }
  }

  private resolvePayloadErrorCode(payload: unknown) {
    if (!payload || typeof payload !== 'object') return null;

    const errorCode = (payload as { errorCode?: unknown }).errorCode;
    return typeof errorCode === 'string' && errorCode.trim()
      ? errorCode.trim()
      : null;
  }

  private resolveDefaultMessage(statusCode: number) {
    switch (statusCode) {
      case HTTP_STATUS.BAD_REQUEST:
        return 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.';
      case HTTP_STATUS.UNAUTHORIZED:
        return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
      case HTTP_STATUS.FORBIDDEN:
        return 'Bạn không có quyền thực hiện chức năng này.';
      case HTTP_STATUS.NOT_FOUND:
        return 'Dữ liệu không tồn tại.';
      case HTTP_STATUS.CONFLICT:
        return 'Dữ liệu đã tồn tại hoặc đã thay đổi. Vui lòng kiểm tra lại.';
      case HTTP_STATUS.TOO_MANY_REQUESTS:
        return 'Bạn thao tác quá nhanh. Vui lòng thử lại sau.';
      default:
        return 'Không thể thực hiện thao tác.';
    }
  }

  private resolvePrismaError(exception: unknown) {
    if (!(exception instanceof Prisma.PrismaClientKnownRequestError)) {
      return null;
    }

    switch (exception.code) {
      case 'P2002':
        return {
          statusCode: HTTP_STATUS.CONFLICT,
          errorCode: 'UNIQUE_CONSTRAINT_VIOLATION',
          message: 'Dữ liệu đã tồn tại.',
        };
      case 'P2003':
        return {
          statusCode: HTTP_STATUS.BAD_REQUEST,
          errorCode: 'FOREIGN_KEY_CONSTRAINT_VIOLATION',
          message: 'Dữ liệu liên quan không hợp lệ.',
        };
      case 'P2025':
        return {
          statusCode: HTTP_STATUS.NOT_FOUND,
          errorCode: 'RECORD_NOT_FOUND',
          message: 'Dữ liệu không tồn tại.',
        };
      default:
        return {
          statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
          errorCode: 'DATABASE_ERROR',
          message: 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.',
        };
    }
  }
}
