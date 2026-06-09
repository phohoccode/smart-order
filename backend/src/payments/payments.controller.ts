import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CashPaymentDto } from './dto/cash-payment.dto';
import { CreateQrPaymentDto } from './dto/create-qr-payment.dto';
import { PayosWebhookDto } from './dto/payos-webhook.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-qr')
  @UseGuards(JwtAuthGuard)
  createQr(@CurrentUser() user: AuthUser, @Body() dto: CreateQrPaymentDto) {
    return this.paymentsService.createQrPayment(user, dto);
  }

  @Get('order/:orderId')
  @UseGuards(JwtAuthGuard)
  findByOrder(
    @CurrentUser() user: AuthUser,
    @Param('orderId') orderId: string,
  ) {
    return this.paymentsService.findByOrder(user, orderId);
  }

  @Post('cash')
  @UseGuards(JwtAuthGuard)
  payCash(@CurrentUser() user: AuthUser, @Body() dto: CashPaymentDto) {
    return this.paymentsService.payCash(user, dto);
  }

  @Post('payos/webhook')
  handlePayosWebhook(@Body() dto: PayosWebhookDto) {
    return this.paymentsService.handlePayosWebhook(dto);
  }
}
