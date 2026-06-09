import { IsString } from 'class-validator';

export class CreateQrPaymentDto {
  @IsString()
  orderId: string;
}
