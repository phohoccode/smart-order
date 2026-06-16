import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ example: 'Nguyễn Văn A', description: 'Tên người nhận' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  receiverName: string;

  @ApiProperty({
    example: '0901234567',
    description: 'Số điện thoại người nhận',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  phone: string;

  @ApiProperty({
    example: 'Hòa Tân, Châu Thành, Đồng Tháp',
    description: 'Địa chỉ giao hàng',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  addressLine: string;

  @ApiPropertyOptional({ example: 'Gọi trước khi giao' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;

  @ApiProperty({
    example: 'delivery_zone_id',
    description: 'ID khu vực giao hàng',
  })
  @IsString()
  @IsNotEmpty()
  deliveryZoneId: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Đặt làm địa chỉ mặc định',
  })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
