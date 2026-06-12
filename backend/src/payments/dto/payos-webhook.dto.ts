import { Type } from 'class-transformer';
import { IsIn, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class PayosWebhookDto {
  @IsString()
  providerRef: string;

  @IsOptional()
  @IsString()
  transactionId?: string;

  @IsIn(['PAID', 'FAILED', 'CANCELLED'])
  status: 'PAID' | 'FAILED' | 'CANCELLED';

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  amount?: number;

  @IsString()
  checksum: string;
}
