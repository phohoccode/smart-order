import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp']);

@Injectable()
export class R2Service {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly publicBaseUrl: string;

  constructor(configService: ConfigService) {
    const accountId = configService.getOrThrow<string>('R2_ACCOUNT_ID');
    const accessKeyId = configService.getOrThrow<string>('R2_ACCESS_KEY_ID');
    const secretAccessKey = configService.getOrThrow<string>(
      'R2_SECRET_ACCESS_KEY',
    );

    this.bucket = configService.getOrThrow<string>('R2_BUCKET_NAME');
    this.publicBaseUrl = configService
      .getOrThrow<string>('R2_PUBLIC_BASE_URL')
      .replace(/\/$/, '');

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
    const extension = extname(file.originalname).toLowerCase();
    const safeExtension = allowedExtensions.has(extension) ? extension : '.jpg';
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
