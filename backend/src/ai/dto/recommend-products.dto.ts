import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';

export enum AiBudget {
  ALL = 'ALL',
  UNDER_30000 = 'UNDER_30000',
  UNDER_50000 = 'UNDER_50000',
  UNDER_100000 = 'UNDER_100000',
}

export enum AiFoodType {
  ALL = 'ALL',
  DRINK = 'DRINK',
  SNACK = 'SNACK',
  COFFEE = 'COFFEE',
  TEA = 'TEA',
}

export class RecommendProductsDto {
  @IsString()
  @Length(3, 500)
  message: string;

  @IsOptional()
  @IsEnum(AiBudget)
  budget?: AiBudget;

  @IsOptional()
  @IsEnum(AiFoodType)
  foodType?: AiFoodType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(4)
  peopleCount?: number;
}
