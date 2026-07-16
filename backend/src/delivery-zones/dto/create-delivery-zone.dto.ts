import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateDeliveryZoneDto {
  @ApiProperty({
    example: 'Hòa Tân - Châu Thành',
    description: 'Tên khu vực giao hàng',
  })
  @IsString()
  @MaxLength(120)
  name: string;

  @ApiPropertyOptional({ example: 'Phạm vi giao trong xã Hòa Tân' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 12000,
    nullable: true,
    description: 'Để trống để dùng phí mặc định; nhập 0 để miễn phí',
  })
  @IsOptional()
  @Transform(({ value }) =>
    value === null || value === undefined || value === ''
      ? null
      : Number(value),
  )
  @IsNumber()
  @Min(0)
  deliveryFee?: number | null;

  @ApiPropertyOptional({ example: true, description: 'Trạng thái hoạt động' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: 'Hòa Tân, Châu Thành, Đồng Tháp',
    description: 'Địa chỉ trung tâm khu vực',
  })
  @IsOptional()
  @IsString()
  centerAddress?: string | null;

  @ApiPropertyOptional({ example: 10.123456, minimum: -90, maximum: 90 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude?: number | null;

  @ApiPropertyOptional({ example: 105.123456, minimum: -180, maximum: 180 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude?: number | null;

  @ApiPropertyOptional({
    example: 5,
    description: 'Bán kính giao hàng tính bằng km',
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  radiusKm?: number | null;
}
