import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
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
    return this.uploadImage(file, 'product-images');
  }

  async uploadBannerImage(file: Express.Multer.File) {
    return this.uploadImage(file, 'banner-images');
  }

  async deleteManagedImage(imageUrl: string | null | undefined) {
    if (!this.client || !this.bucket || !this.publicBaseUrl || !imageUrl) {
      return false;
    }

    const key = getManagedR2Key(imageUrl, this.publicBaseUrl);
    if (!key) return false;

    try {
      await this.client.send(
        new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      return true;
    } catch (error) {
      this.logger.warn(
        `Unable to delete managed R2 image ${key}: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
      return false;
    }
  }

  private async uploadImage(
    file: Express.Multer.File,
    folder: 'banner-images' | 'product-images',
  ) {
    if (!this.client || !this.bucket || !this.publicBaseUrl) {
      throw new ServiceUnavailableException('Image upload is not configured.');
    }

    const extension = extname(file.originalname).toLowerCase();
    const safeExtension = allowedImageExtensions.has(extension)
      ? extension
      : '.jpg';
    const key = `${folder}/${new Date().getFullYear()}/${randomUUID()}${safeExtension}`;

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

export function getManagedR2Key(imageUrl: string, publicBaseUrl: string) {
  const normalizedBase = publicBaseUrl.replace(/\/$/, '');
  if (!imageUrl.startsWith(`${normalizedBase}/`)) return null;

  const key = imageUrl.slice(normalizedBase.length + 1);
  return /^(product-images|banner-images)\/[A-Za-z0-9/_-]+\.(jpe?g|png|webp)$/i.test(
    key,
  )
    ? key
    : null;
}

function normalizeConfig(value?: string) {
  return value?.trim().replace(/^["']|["']$/g, '') || undefined;
}
