import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString, Min } from 'class-validator';

export class ApplyPromotionDto {
  @ApiProperty({ example: 'SALE10', description: 'Mã khuyến mãi' })
  @IsString()
  code: string;

  @ApiProperty({ example: 150000, description: 'Giá trị đơn hàng trước giảm' })
  @Type(() => Number)
  @Min(0)
  orderAmount: number;
}
