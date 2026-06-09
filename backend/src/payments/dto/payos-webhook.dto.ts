import { IsIn, IsNumber, IsOptional, IsString } from 'class-validator';

export class PayosWebhookDto {
  @IsString()
  providerRef: string;

  @IsOptional()
  @IsString()
  transactionId?: string;

  @IsIn(['PAID', 'FAILED', 'CANCELLED'])
  status: 'PAID' | 'FAILED' | 'CANCELLED';

  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  checksum?: string;
}
