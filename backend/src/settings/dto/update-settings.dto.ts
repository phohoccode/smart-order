import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsInt,
  Matches,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { StoreStatus } from '../settings.types';

export class UpdateSettingsDto {
  @ApiPropertyOptional({ example: 'PhoDev', description: 'Tên cửa hàng' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  storeName?: string;

  @ApiPropertyOptional({ example: '0901234567' })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  storePhone?: string;

  @ApiPropertyOptional({ example: 'store@example.com' })
  @IsOptional()
  @ValidateIf((dto: UpdateSettingsDto) => dto.storeEmail !== '')
  @IsEmail()
  @MaxLength(120)
  storeEmail?: string;

  @ApiPropertyOptional({ example: '123 Nguyễn Trãi, Quận 1' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  storeAddress?: string;

  @ApiPropertyOptional({ example: 'Mô tả ngắn về cửa hàng' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  storeDescription?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  onlineOrderingEnabled?: boolean;

  @ApiPropertyOptional({ example: 50000 })
  @IsOptional()
  @Type(() => Number)
  @Min(0)
  minimumOrderValue?: number;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  defaultPreparationMinutes?: number;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  customerCancelPendingEnabled?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  deliveryEnabled?: boolean;

  @ApiPropertyOptional({ example: 15000 })
  @IsOptional()
  @Type(() => Number)
  @Min(0)
  defaultDeliveryFee?: number;

  @ApiPropertyOptional({ example: 200000 })
  @IsOptional()
  @Type(() => Number)
  @Min(0)
  freeDeliveryThreshold?: number;

  @ApiPropertyOptional({ example: 'Giao hàng trong bán kính hỗ trợ.' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  deliveryNote?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  cashPaymentEnabled?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  qrPaymentEnabled?: boolean;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  payosPaymentEnabled?: boolean;

  @ApiPropertyOptional({ example: 'SO-{orderCode}' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  defaultTransferContent?: string;

  @ApiPropertyOptional({ example: '970436' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  @Matches(/^[A-Za-z0-9_-]*$/)
  manualQrBankCode?: string;

  @ApiPropertyOptional({ example: '1234567890' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  @Matches(/^[A-Za-z0-9_-]*$/)
  manualQrAccountNumber?: string;

  @ApiPropertyOptional({ example: 'SMARTORDER CO LTD' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  manualQrAccountName?: string;

  @ApiPropertyOptional({ example: 'compact2' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  manualQrTemplate?: string;

  @ApiPropertyOptional({ example: '#f97316' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  @Matches(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/)
  primaryAccentColor?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showStoreStatusBadge?: boolean;

  @ApiPropertyOptional({ enum: ['OPEN', 'PAUSED'], example: 'OPEN' })
  @IsOptional()
  @IsIn(['OPEN', 'PAUSED'])
  storeStatus?: StoreStatus;

  @ApiPropertyOptional({ example: 'Thông báo dành cho khách hàng' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  customerAnnouncement?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  aiRecommendationEnabled?: boolean;
}
