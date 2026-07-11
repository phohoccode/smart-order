import { IsString } from 'class-validator';

export class CancelOrderItemDto {
  @IsString()
  reason: string;
}
