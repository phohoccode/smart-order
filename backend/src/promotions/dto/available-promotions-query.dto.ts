import { Type } from 'class-transformer';
import { IsOptional, Min } from 'class-validator';

export class AvailablePromotionsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @Min(0)
  orderAmount?: number;
}
