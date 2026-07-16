import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { AnyPermissions } from '../common/decorators/permissions.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../common/guards/permissions.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types/auth-user';
import { CashPaymentDto } from './dto/cash-payment.dto';
import { PayosWebhookDto } from './dto/payos-webhook.dto';
import { PaymentsService } from './payments.service';

@Controller('payments')
@ApiTags('Payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('orders/:orderId/manual-qr')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Tạo thanh toán QR.' })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard)
  createManualQr(
    @CurrentUser() user: AuthUser,
    @Param('orderId') orderId: string,
  ) {
    return this.paymentsService.createManualQrPayment(user, orderId);
  }

  @Post('orders/:orderId/payos')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Tạo liên kết thanh toán PayOS.' })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard)
  createPayos(
    @CurrentUser() user: AuthUser,
    @Param('orderId') orderId: string,
  ) {
    return this.paymentsService.createPayosPayment(user, orderId);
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
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @AnyPermissions('orders:manage', 'pos:use')
  payCash(@CurrentUser() user: AuthUser, @Body() dto: CashPaymentDto) {
    return this.paymentsService.payCash(user, dto);
  }

  @Patch(':paymentId/confirm-manual')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Xác nhận thanh toán QR thủ công.' })
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  @UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
  @Roles(UserRole.ADMIN, UserRole.STAFF)
  @AnyPermissions('orders:manage', 'pos:use')
  confirmManualPayment(
    @CurrentUser() user: AuthUser,
    @Param('paymentId') paymentId: string,
  ) {
    return this.paymentsService.confirmManualPayment(user, paymentId);
  }

  @Post('payos/webhook')
  @HttpCode(200)
  @ApiOkResponse({ description: 'Webhook PayOS.' })
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  handlePayosWebhook(@Body() dto: PayosWebhookDto) {
    return this.paymentsService.handlePayosWebhook(dto);
  }
}
