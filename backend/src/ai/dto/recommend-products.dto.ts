import { IsString, Length } from 'class-validator';

export class RecommendProductsDto {
  @IsString()
  @Length(3, 500)
  message: string;
}
