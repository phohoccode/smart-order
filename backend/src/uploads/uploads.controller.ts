import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { UserRole } from '@prisma/client';
import { memoryStorage } from 'multer';
import { basename, extname } from 'node:path';
import { Permissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { R2Service } from './r2.service';
import {
  allowedImageExtensions,
  allowedImageMimeTypes,
  IMAGE_UPLOAD_MAX_BYTES,
} from './upload.constants';

const forbiddenFilenameCharacters = new Set([
  '\\',
  '/',
  '<',
  '>',
  ':',
  '"',
  '|',
  '?',
  '*',
]);

function hasAllowedImageSignature(file: Express.Multer.File) {
  const buffer = file.buffer;

  if (file.mimetype === 'image/png') {
    return buffer
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  }

  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }

  if (file.mimetype === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }

  return false;
}

function hasSafeOriginalName(originalName: string) {
  const normalizedName = basename(originalName).normalize('NFKC');
  const extension = extname(normalizedName).toLowerCase();
  const nameWithoutExtension = normalizedName.slice(0, -extension.length);
  const hasUnsafeCharacter = Array.from(normalizedName).some((character) => {
    return (
      forbiddenFilenameCharacters.has(character) ||
      character.charCodeAt(0) <= 0x1f
    );
  });

  return (
    normalizedName.length > 0 &&
    normalizedName.length <= 120 &&
    normalizedName === originalName &&
    allowedImageExtensions.has(extension) &&
    !nameWithoutExtension.includes('.') &&
    !hasUnsafeCharacter
  );
}

@Controller('uploads')
@ApiTags('Uploads')
export class UploadsController {
  constructor(private readonly r2Service: R2Service) {}

  @Post('product-images')
  @ApiBearerAuth('access-token')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: { type: 'string', format: 'binary' },
      },
      required: ['file'],
    },
  })
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('products:manage')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: IMAGE_UPLOAD_MAX_BYTES },
      fileFilter: (_request, file, callback) => {
        const extension = extname(file.originalname).toLowerCase();

        if (
          !allowedImageMimeTypes.has(file.mimetype) ||
          !allowedImageExtensions.has(extension) ||
          !hasSafeOriginalName(file.originalname)
        ) {
          callback(
            new BadRequestException(
              'Chỉ cho phép tải lên ảnh jpg, jpeg, png hoặc webp hợp lệ.',
            ),
            false,
          );
          return;
        }

        callback(null, true);
      },
    }),
  )
  async uploadProductImage(@UploadedFile() file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Vui lòng chọn ảnh sản phẩm.');
    }

    if (!hasAllowedImageSignature(file)) {
      throw new BadRequestException(
        'Nội dung file không khớp định dạng ảnh được phép.',
      );
    }

    return this.r2Service.uploadProductImage(file);
  }

  @Post('banner-images')
  @ApiBearerAuth('access-token')
  @ApiConsumes('multipart/form-data')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @Permissions('banners:manage')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: memoryStorage(),
      limits: { fileSize: IMAGE_UPLOAD_MAX_BYTES },
      fileFilter: (_request, file, callback) => {
        const extension = extname(file.originalname).toLowerCase();
        if (
          !allowedImageMimeTypes.has(file.mimetype) ||
          !allowedImageExtensions.has(extension) ||
          !hasSafeOriginalName(file.originalname)
        ) {
          callback(new BadRequestException('Ảnh banner không hợp lệ.'), false);
          return;
        }
        callback(null, true);
      },
    }),
  )
  async uploadBannerImage(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('Vui lòng chọn ảnh banner.');
    if (!hasAllowedImageSignature(file)) {
      throw new BadRequestException('Nội dung file ảnh banner không hợp lệ.');
    }
    return this.r2Service.uploadBannerImage(file);
  }
}
