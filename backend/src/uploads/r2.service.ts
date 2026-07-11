import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { allowedImageExtensions } from './upload.constants';

@Injectable()
export class R2Service {
  private readonly logger = new Logger(R2Service.name);
  private readonly client?: S3Client;
  private readonly bucket?: string;
  private readonly publicBaseUrl?: string;

  constructor(configService: ConfigService) {
    const accountId = normalizeConfig(
      configService.get<string>('R2_ACCOUNT_ID'),
    );
    const accessKeyId = normalizeConfig(
      configService.get<string>('R2_ACCESS_KEY_ID'),
    );
    const secretAccessKey = normalizeConfig(
      configService.get<string>('R2_SECRET_ACCESS_KEY'),
    );
    const bucket = normalizeConfig(configService.get<string>('R2_BUCKET_NAME'));
    const publicBaseUrl = normalizeConfig(
      configService.get<string>('R2_PUBLIC_BASE_URL'),
    );

    if (
      !accountId ||
      !accessKeyId ||
      !secretAccessKey ||
      !bucket ||
      !publicBaseUrl
    ) {
      this.logger.warn(
        'R2 upload is disabled because one or more R2_* environment variables are missing.',
      );
      return;
    }

    this.bucket = bucket;
    this.publicBaseUrl = publicBaseUrl.replace(/\/$/, '');
    this.client = new S3Client({
      region: 'auto',
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  async uploadProductImage(file: Express.Multer.File) {
    if (!this.client || !this.bucket || !this.publicBaseUrl) {
      throw new ServiceUnavailableException('Image upload is not configured.');
    }

    const extension = extname(file.originalname).toLowerCase();
    const safeExtension = allowedImageExtensions.has(extension)
      ? extension
      : '.jpg';
    const key = `product-images/${new Date().getFullYear()}/${randomUUID()}${safeExtension}`;

    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );

    return {
      key,
      imageUrl: `${this.publicBaseUrl}/${key}`,
    };
  }
}

function normalizeConfig(value?: string) {
  return value?.trim().replace(/^["']|["']$/g, '') || undefined;
}
