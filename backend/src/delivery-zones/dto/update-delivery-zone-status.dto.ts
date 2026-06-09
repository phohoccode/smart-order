import { IsBoolean } from 'class-validator';

export class UpdateDeliveryZoneStatusDto {
  @IsBoolean()
  isActive: boolean;
}
