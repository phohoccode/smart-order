import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  receiverName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  phone: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  addressLine: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;

  @IsString()
  @IsNotEmpty()
  deliveryZoneId: string;

  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
