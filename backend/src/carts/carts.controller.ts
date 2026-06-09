import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { OptionalJwtAuthGuard } from '../common/guards/optional-jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CartsService } from './carts.service';
import { AddCartItemDto } from './dto/add-cart-item.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';

type RequestWithUser = { user?: AuthUser | null };

@Controller('cart')
@UseGuards(OptionalJwtAuthGuard)
export class CartsController {
  constructor(private readonly cartsService: CartsService) {}

  @Get()
  getCart(
    @Req() request: RequestWithUser,
    @Headers('x-cart-session-id') sessionId?: string,
  ) {
    return this.cartsService.getCart({
      customerId: request.user?.id,
      sessionId,
    });
  }

  @Post('items')
  addItem(
    @Req() request: RequestWithUser,
    @Headers('x-cart-session-id') sessionId: string | undefined,
    @Body() dto: AddCartItemDto,
  ) {
    return this.cartsService.addItem(
      { customerId: request.user?.id, sessionId },
      dto,
    );
  }

  @Patch('items/:id')
  updateItem(
    @Req() request: RequestWithUser,
    @Headers('x-cart-session-id') sessionId: string | undefined,
    @Param('id') id: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    return this.cartsService.updateItem(
      { customerId: request.user?.id, sessionId },
      id,
      dto,
    );
  }

  @Delete('items/:id')
  removeItem(
    @Req() request: RequestWithUser,
    @Headers('x-cart-session-id') sessionId: string | undefined,
    @Param('id') id: string,
  ) {
    return this.cartsService.removeItem(
      { customerId: request.user?.id, sessionId },
      id,
    );
  }

  @Delete('clear')
  clear(
    @Req() request: RequestWithUser,
    @Headers('x-cart-session-id') sessionId?: string,
  ) {
    return this.cartsService.clear({ customerId: request.user?.id, sessionId });
  }
}
