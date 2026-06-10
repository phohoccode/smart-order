import { Controller, Get, Param, Query } from '@nestjs/common';
import { PublicCatalogService } from './public-catalog.service';

@Controller('public')
export class PublicCatalogController {
  constructor(private readonly publicCatalogService: PublicCatalogService) {}

  @Get('products')
  findProducts(
    @Query()
    query: {
      search?: string;
      categoryId?: string;
      page?: string;
      limit?: string;
      sort?: string;
    },
  ) {
    return this.publicCatalogService.findProducts(query);
  }

  @Get('products/:slug')
  findProductBySlug(@Param('slug') slug: string) {
    return this.publicCatalogService.findProductBySlug(slug);
  }

  @Get('categories')
  findCategories() {
    return this.publicCatalogService.findCategories();
  }
}
