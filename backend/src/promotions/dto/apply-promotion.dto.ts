import { Type } from 'class-transformer';
import { IsString, Min } from 'class-validator';

export class ApplyPromotionDto {
  @IsString()
  code: string;

  @Type(() => Number)
  @Min(0)
  orderAmount: number;
}
