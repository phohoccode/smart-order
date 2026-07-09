import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Request, Response } from 'express';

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
        : HttpStatus.INTERNAL_SERVER_ERROR);
    const payload =
      prismaError?.message ??
      (exception instanceof HttpException ? exception.getResponse() : null);
    const errors = this.resolveErrors(payload);
    const fallbackMessage =
      statusCode === HttpStatus.INTERNAL_SERVER_ERROR
        ? 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.'
        : this.resolveDefaultMessage(statusCode);
    const message = errors[0] ?? fallbackMessage;
    const body: ErrorResponse = {
      success: false,
      message,
      errorCode: prismaError?.errorCode ?? this.resolveErrorCode(statusCode),
      errors,
      statusCode,
      timestamp: new Date().toISOString(),
      path: request.originalUrl || request.url,
    };

    if (statusCode >= 500) {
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
      case HttpStatus.BAD_REQUEST:
        return 'BAD_REQUEST';
      case HttpStatus.UNAUTHORIZED:
        return 'UNAUTHORIZED';
      case HttpStatus.FORBIDDEN:
        return 'FORBIDDEN';
      case HttpStatus.NOT_FOUND:
        return 'NOT_FOUND';
      case HttpStatus.CONFLICT:
        return 'CONFLICT';
      case HttpStatus.UNPROCESSABLE_ENTITY:
        return 'VALIDATION_ERROR';
      case HttpStatus.TOO_MANY_REQUESTS:
        return 'RATE_LIMITED';
      default:
        return statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR';
    }
  }

  private resolveDefaultMessage(statusCode: number) {
    switch (statusCode) {
      case HttpStatus.BAD_REQUEST:
        return 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.';
      case HttpStatus.UNAUTHORIZED:
        return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
      case HttpStatus.FORBIDDEN:
        return 'Bạn không có quyền thực hiện chức năng này.';
      case HttpStatus.NOT_FOUND:
        return 'Dữ liệu không tồn tại.';
      case HttpStatus.CONFLICT:
        return 'Dữ liệu đã tồn tại hoặc đã thay đổi. Vui lòng kiểm tra lại.';
      case HttpStatus.TOO_MANY_REQUESTS:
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
          statusCode: HttpStatus.CONFLICT,
          errorCode: 'UNIQUE_CONSTRAINT_VIOLATION',
          message: 'Dữ liệu đã tồn tại.',
        };
      case 'P2003':
        return {
          statusCode: HttpStatus.BAD_REQUEST,
          errorCode: 'FOREIGN_KEY_CONSTRAINT_VIOLATION',
          message: 'Dữ liệu liên quan không hợp lệ.',
        };
      case 'P2025':
        return {
          statusCode: HttpStatus.NOT_FOUND,
          errorCode: 'RECORD_NOT_FOUND',
          message: 'Dữ liệu không tồn tại.',
        };
      default:
        return {
          statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          errorCode: 'DATABASE_ERROR',
          message: 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.',
        };
    }
  }
}
