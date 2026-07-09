import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import {
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';

export class CreateNotificationDto {
  @ApiProperty({ example: 'Có đơn hàng mới' })
  @IsString()
  @MaxLength(160)
  title!: string;

  @ApiProperty({ example: 'Đơn hàng SO-20260709-0001 cần xử lý.' })
  @IsString()
  @MaxLength(1000)
  message!: string;

  @ApiPropertyOptional({ example: 'ORDER' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  type?: string;

  @ApiPropertyOptional({ example: '/admin/orders/order-id' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  linkUrl?: string;

  @ApiPropertyOptional({ example: 'user-id' })
  @ValidateIf((dto: CreateNotificationDto) => !dto.role)
  @IsString()
  @MaxLength(191)
  userId?: string;

  @ApiPropertyOptional({ enum: UserRole })
  @ValidateIf((dto: CreateNotificationDto) => !dto.userId)
  @IsEnum(UserRole)
  role?: UserRole;
}
