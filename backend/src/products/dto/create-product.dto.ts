import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Cà phê sữa', description: 'Tên sản phẩm' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ example: 'ca-phe-sua', description: 'Slug sản phẩm' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 'Cà phê sữa đá truyền thống' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 35000, description: 'Giá bán' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 100, description: 'Tồn kho' })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  stock: number;

  @ApiProperty({ example: 'category_id', description: 'ID danh mục' })
  @IsString()
  categoryId: string;

  @ApiPropertyOptional({ enum: ProductStatus, example: ProductStatus.ACTIVE })
  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  @ApiPropertyOptional({ example: true, description: 'Đánh dấu nổi bật' })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({ example: 'https://cdn.example.com/product.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string;
}
