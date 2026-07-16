import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryPublicProductsDto extends PaginationDto {
  @ApiPropertyOptional({ example: 'cà phê' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string;

  @ApiPropertyOptional({ example: 'category-id' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  categoryId?: string;

  @ApiPropertyOptional({
    enum: ['featured', 'newest', 'price_asc', 'price_desc', 'name_asc'],
    default: 'featured',
  })
  @IsOptional()
  @IsIn(['featured', 'newest', 'price_asc', 'price_desc', 'name_asc'])
  sort?: 'featured' | 'newest' | 'price_asc' | 'price_desc' | 'name_asc';
}
