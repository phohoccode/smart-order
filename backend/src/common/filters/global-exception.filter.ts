import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

type ErrorResponse = {
  success: false;
  message: string;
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
    const statusCode: number =
      exception instanceof HttpException ? exception.getStatus() : 500;
    const payload =
      exception instanceof HttpException ? exception.getResponse() : null;
    const errors = this.resolveErrors(payload);
    const message =
      errors[0] ??
      (exception instanceof Error
        ? exception.message
        : 'Internal server error');
    const body: ErrorResponse = {
      success: false,
      message: statusCode === 500 ? 'Internal server error' : message,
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
}
