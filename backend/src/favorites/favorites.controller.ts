import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { FavoritesService } from './favorites.service';

@Controller('favorites')
@ApiTags('Favorites')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CUSTOMER)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  @ApiOkResponse({
    description: 'Danh sách sản phẩm yêu thích của khách hàng.',
  })
  findMy(@CurrentUser() user: AuthUser, @Query() query: PaginationDto) {
    return this.favoritesService.findMy(user.id, query);
  }

  @Get('product-ids')
  @ApiOkResponse({
    description: 'Danh sách productId đang được yêu thích.',
  })
  findMyProductIds(@CurrentUser() user: AuthUser) {
    return this.favoritesService.findMyProductIds(user.id);
  }

  @Get('count')
  @ApiOkResponse({
    description: 'Số lượng sản phẩm yêu thích của khách hàng.',
  })
  countMy(@CurrentUser() user: AuthUser) {
    return this.favoritesService.countMy(user.id);
  }

  @Post(':productId')
  @ApiOkResponse({
    description: 'Thêm sản phẩm vào danh sách yêu thích.',
  })
  add(@CurrentUser() user: AuthUser, @Param('productId') productId: string) {
    return this.favoritesService.add(user.id, productId);
  }

  @Delete(':productId')
  @ApiOkResponse({
    description: 'Xóa sản phẩm khỏi danh sách yêu thích.',
  })
  remove(@CurrentUser() user: AuthUser, @Param('productId') productId: string) {
    return this.favoritesService.remove(user.id, productId);
  }
}
