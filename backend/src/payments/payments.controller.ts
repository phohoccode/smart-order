import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CashPaymentDto } from './dto/cash-payment.dto';
import { CreateQrPaymentDto } from './dto/create-qr-payment.dto';
import { PayosWebhookDto } from './dto/payos-webhook.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
@ApiTags('Payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-qr')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Tạo thanh toán QR.' })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard)
  createQr(@CurrentUser() user: AuthUser, @Body() dto: CreateQrPaymentDto) {
    return this.paymentsService.createQrPayment(user, dto);
  }

  @Get('order/:orderId')
  @ApiBearerAuth('access-token')
  @UseGuards(JwtAuthGuard)
  findByOrder(
    @CurrentUser() user: AuthUser,
    @Param('orderId') orderId: string,
  ) {
    return this.paymentsService.findByOrder(user, orderId);
  }

  @Post('cash')
  @ApiBearerAuth('access-token')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard)
  payCash(@CurrentUser() user: AuthUser, @Body() dto: CashPaymentDto) {
    return this.paymentsService.payCash(user, dto);
  }

  @Post('payos/webhook')
  @HttpCode(200)
  @ApiOkResponse({ description: 'Webhook PayOS.' })
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  handlePayosWebhook(@Body() dto: PayosWebhookDto) {
    return this.paymentsService.handlePayosWebhook(dto);
  }
}
