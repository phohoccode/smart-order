import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAddressDto {
  @IsString()
  @MaxLength(120)
  receiverName: string;

  @IsString()
  @MaxLength(30)
  phone: string;

  @IsString()
  addressLine: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsString()
  deliveryZoneId: string;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
