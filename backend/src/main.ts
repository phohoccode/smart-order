import {
  BadRequestException,
  ValidationError,
  ValidationPipe,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { ConfiguredSocketIoAdapter } from './common/adapters/configured-socket-io.adapter';
import { RequestContextService } from './audit-logs/request-context.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const requestContext = app.get(RequestContextService);
  const isProduction = configService.get<string>('NODE_ENV') === 'production';
  const frontendUrls = getAllowedOrigins(configService);
  app.useWebSocketAdapter(new ConfiguredSocketIoAdapter(app, frontendUrls));
  const expressApp = app.getHttpAdapter().getInstance() as {
    disable?: (setting: string) => void;
  };

  expressApp.disable?.('x-powered-by');

  app.use((request: Request, _response: Response, next: NextFunction) => {
    requestContext.run(
      {
        ipAddress: request.ip,
        userAgent: request.headers['user-agent'],
      },
      next,
    );
  });

  app.use(
    helmet({
      contentSecurityPolicy: isProduction
        ? {
            directives: {
              defaultSrc: ["'self'"],
              baseUri: ["'self'"],
              connectSrc: ["'self'", ...frontendUrls],
              frameAncestors: ["'none'"],
              imgSrc: ["'self'", 'data:', 'https:'],
              objectSrc: ["'none'"],
              scriptSrc: ["'self'"],
              styleSrc: ["'self'", "'unsafe-inline'"],
            },
          }
        : false,
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: { policy: 'same-origin' },
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      hsts: isProduction
        ? {
            maxAge: 15552000,
            includeSubDomains: true,
            preload: false,
          }
        : false,
      permittedCrossDomainPolicies: { permittedPolicies: 'none' },
      referrerPolicy: { policy: 'no-referrer' },
    }),
  );

  app.use((_request: Request, response: Response, next: NextFunction) => {
    response.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), payment=(), usb=(), browsing-topics=()',
    );
    next();
  });

  app.enableCors({
    origin: frontendUrls,
    credentials: true,
    methods: ['GET', 'HEAD', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'X-Requested-With'],
    maxAge: 600,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors: ValidationError[]) =>
        new BadRequestException(flattenValidationErrors(errors)),
    }),
  );

  const enableSwagger =
    configService.get<string>('ENABLE_SWAGGER') === 'true' ||
    (!isProduction && configService.get<string>('ENABLE_SWAGGER') !== 'false');

  if (enableSwagger) {
    if (isProduction) {
      const swaggerUser = normalizeConfig(
        configService.get<string>('SWAGGER_USER'),
      );
      const swaggerPassword = normalizeConfig(
        configService.get<string>('SWAGGER_PASSWORD'),
      );

      if (!swaggerUser || !swaggerPassword) {
        throw new Error(
          'SWAGGER_USER and SWAGGER_PASSWORD are required when ENABLE_SWAGGER=true in production.',
        );
      }

      app.use(
        ['/api/docs', '/api/docs-json'],
        createBasicAuthMiddleware(swaggerUser, swaggerPassword),
      );
    }

    const swaggerConfig = new DocumentBuilder()
      .setTitle('SmartOrder API')
      .setDescription(
        'Tài liệu API cho hệ thống đặt món và quản lý nhà hàng SmartOrder.',
      )
      .setVersion('1.0.0')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'Authorization',
          description: 'Nhập JWT access token',
          in: 'header',
        },
        'access-token',
      )
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);

    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: {
        persistAuthorization: !isProduction,
      },
    });
  }

  await app.listen(configService.get<string>('PORT') ?? 3001);
}

function getAllowedOrigins(configService: ConfigService) {
  const isProduction = configService.get<string>('NODE_ENV') === 'production';
  const allowedOrigins = (
    configService.get<string>('FRONTEND_URL') ?? 'http://localhost:3000'
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (
    isProduction &&
    (!allowedOrigins.length || allowedOrigins.includes('*'))
  ) {
    throw new Error(
      'FRONTEND_URL must contain explicit origins in production.',
    );
  }

  return allowedOrigins;
}

function createBasicAuthMiddleware(username: string, password: string) {
  return (request: Request, response: Response, next: NextFunction) => {
    const header = request.headers.authorization;
    const unauthorized = () => {
      response.setHeader('WWW-Authenticate', 'Basic realm="SmartOrder API"');
      response.status(401).send('Authentication required');
    };

    if (!header?.startsWith('Basic ')) {
      unauthorized();
      return;
    }

    const credentials = Buffer.from(header.slice(6), 'base64')
      .toString('utf8')
      .split(':');
    const [inputUser, inputPassword] = credentials;

    if (inputUser !== username || inputPassword !== password) {
      unauthorized();
      return;
    }

    next();
  };
}

function flattenValidationErrors(errors: ValidationError[]) {
  const messages: string[] = [];

  for (const error of errors) {
    if (error.constraints) {
      messages.push(...Object.values(error.constraints));
    }

    if (error.children?.length) {
      messages.push(...flattenValidationErrors(error.children));
    }
  }

  return messages.length ? messages : ['Dữ liệu không hợp lệ.'];
}

function normalizeConfig(value?: string) {
  return value?.trim().replace(/^["']|["']$/g, '') || undefined;
}

void bootstrap();
