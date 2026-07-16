import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { QueryPublicProductsDto } from './dto/query-public-products.dto';
import { PublicCatalogService } from './public-catalog.service';

@Controller('public')
@ApiTags('Public Catalog')
export class PublicCatalogController {
  constructor(private readonly publicCatalogService: PublicCatalogService) {}

  @Get('products')
  @ApiOkResponse({ description: 'Danh sách sản phẩm đang mở bán.' })
  findProducts(@Query() query: QueryPublicProductsDto) {
    return this.publicCatalogService.findProducts(query);
  }

  @Get('products/:slug')
  @ApiOkResponse({ description: 'Chi tiết sản phẩm public theo slug.' })
  findProductBySlug(@Param('slug') slug: string) {
    return this.publicCatalogService.findProductBySlug(slug);
  }

  @Get('categories')
  @ApiOkResponse({ description: 'Danh sách danh mục đang hoạt động.' })
  findCategories() {
    return this.publicCatalogService.findCategories();
  }
}
