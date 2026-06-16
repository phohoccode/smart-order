import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ example: 'address_id', description: 'ID địa chỉ giao hàng' })
  @IsString()
  deliveryAddressId: string;

  @ApiPropertyOptional({
    example: 'Giao giờ hành chính',
    description: 'Ghi chú đơn hàng',
  })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiPropertyOptional({ enum: PaymentMethod, example: PaymentMethod.CASH })
  @IsOptional()
  @IsEnum(PaymentMethod)
  paymentMethod?: PaymentMethod;

  @ApiPropertyOptional({ example: 'SALE10', description: 'Mã khuyến mãi' })
  @IsOptional()
  @IsString()
  promotionCode?: string;
}
