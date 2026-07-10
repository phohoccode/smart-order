import {
  Body,
  Controller,
  Get,
  Headers,
  Ip,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { AuthUser } from '../common/types/auth-user';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { LogoutDto } from './dto/logout.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Controller('auth')
@ApiTags('Auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOkResponse({ description: 'Đăng nhập thành công, trả về access token.' })
  @ApiBadRequestResponse({ description: 'Thông tin đăng nhập không hợp lệ.' })
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('register')
  @ApiOkResponse({ description: 'Đăng ký tài khoản khách hàng thành công.' })
  @ApiBadRequestResponse({ description: 'Dữ liệu đăng ký không hợp lệ.' })
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('forgot-password')
  @ApiOkResponse({
    description: 'Gửi email đặt lại mật khẩu nếu tài khoản tồn tại.',
  })
  @Throttle({ default: { limit: 3, ttl: 600_000 } })
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  @Post('reset-password')
  @ApiOkResponse({ description: 'Đặt lại mật khẩu bằng reset token hợp lệ.' })
  @ApiBadRequestResponse({ description: 'Token không hợp lệ hoặc đã hết hạn.' })
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }

  @Patch('change-password')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Đổi mật khẩu người dùng hiện tại.' })
  @ApiBadRequestResponse({ description: 'Dữ liệu đổi mật khẩu không hợp lệ.' })
  @ApiUnauthorizedResponse({ description: 'Thiếu hoặc sai JWT access token.' })
  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  changePassword(
    @CurrentUser() user: AuthUser,
    @Body() dto: ChangePasswordDto,
    @Ip() ipAddress?: string,
    @Headers('user-agent') userAgent?: string,
  ) {
    return this.authService.changePassword(user, dto, {
      ipAddress,
      userAgent,
    });
  }

  @Post('google')
  @ApiOkResponse({ description: 'Đăng nhập Google thành công.' })
  @ApiBadRequestResponse({ description: 'Google token không hợp lệ.' })
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  googleLogin(@Body() dto: GoogleLoginDto) {
    return this.authService.loginWithGoogle(dto);
  }

  @Post('refresh')
  @ApiOkResponse({
    description: 'Làm mới access token bằng refresh token hợp lệ.',
  })
  @ApiUnauthorizedResponse({
    description: 'Refresh token không hợp lệ hoặc đã hết hạn.',
  })
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.refreshToken);
  }

  @Get('me')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Thông tin người dùng hiện tại.' })
  @ApiUnauthorizedResponse({ description: 'Thiếu hoặc sai JWT access token.' })
  @UseGuards(JwtAuthGuard)
  getMe(@CurrentUser() user: AuthUser) {
    return user;
  }

  @Post('logout')
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ description: 'Đăng xuất thành công.' })
  @ApiUnauthorizedResponse({ description: 'Thiếu hoặc sai JWT access token.' })
  @UseGuards(JwtAuthGuard)
  logout(@CurrentUser() user: AuthUser, @Body() dto: LogoutDto) {
    return this.authService.logout(
      user.id,
      dto.refreshToken,
      user.accessTokenId,
      user.accessTokenExpiresAt,
    );
  }
}
