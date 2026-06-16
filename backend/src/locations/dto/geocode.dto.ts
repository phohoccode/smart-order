import { IsString, MaxLength } from 'class-validator';

export class GeocodeDto {
  @IsString()
  @MaxLength(500)
  address!: string;
}
