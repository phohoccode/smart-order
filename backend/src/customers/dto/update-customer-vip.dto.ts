import { IsBoolean } from 'class-validator';

export class UpdateCustomerVipDto {
  @IsBoolean()
  isVip: boolean;
}
