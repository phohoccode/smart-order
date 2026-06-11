import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { StoreStatus } from '../settings.types';

export class UpdateSettingsDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  storeName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  storePhone?: string;

  @IsOptional()
  @ValidateIf((dto: UpdateSettingsDto) => dto.storeEmail !== '')
  @IsEmail()
  @MaxLength(120)
  storeEmail?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  storeAddress?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  storeDescription?: string;

  @IsOptional()
  @IsBoolean()
  onlineOrderingEnabled?: boolean;

  @IsOptional()
  @Type(() => Number)
  @Min(0)
  minimumOrderValue?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  defaultPreparationMinutes?: number;

  @IsOptional()
  @IsBoolean()
  customerCancelPendingEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  deliveryEnabled?: boolean;

  @IsOptional()
  @Type(() => Number)
  @Min(0)
  defaultDeliveryFee?: number;

  @IsOptional()
  @Type(() => Number)
  @Min(0)
  freeDeliveryThreshold?: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  deliveryNote?: string;

  @IsOptional()
  @IsBoolean()
  cashPaymentEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  qrPaymentEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  payosPaymentEnabled?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  defaultTransferContent?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  systemDisplayName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  primaryAccentColor?: string;

  @IsOptional()
  @IsBoolean()
  showStoreStatusBadge?: boolean;

  @IsOptional()
  @IsIn(['OPEN', 'PAUSED'])
  storeStatus?: StoreStatus;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  customerAnnouncement?: string;

  @IsOptional()
  @IsBoolean()
  aiRecommendationEnabled?: boolean;
}
