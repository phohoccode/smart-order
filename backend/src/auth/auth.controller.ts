import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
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
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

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

  @Post('google')
  @ApiOkResponse({ description: 'Đăng nhập Google thành công.' })
  @ApiBadRequestResponse({ description: 'Google token không hợp lệ.' })
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  googleLogin(@Body() dto: GoogleLoginDto) {
    return this.authService.loginWithGoogle(dto);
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
  logout() {
    return this.authService.logout();
  }
}
