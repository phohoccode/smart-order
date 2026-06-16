import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateAddressDto {
  @ApiPropertyOptional({ example: 'Nguyễn Văn A' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  receiverName?: string;

  @ApiPropertyOptional({ example: '0901234567' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  phone?: string;

  @ApiPropertyOptional({ example: 'Hòa Tân, Châu Thành, Đồng Tháp' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  addressLine?: string;

  @ApiPropertyOptional({ example: 'Gọi trước khi giao' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;

  @ApiPropertyOptional({ example: 'delivery_zone_id' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  deliveryZoneId?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
