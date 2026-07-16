import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import {
  STRONG_PASSWORD_MAX_LENGTH,
  STRONG_PASSWORD_MESSAGE,
  STRONG_PASSWORD_MIN_LENGTH,
  STRONG_PASSWORD_PATTERN,
} from '../../common/validators/strong-password';

export class RegisterDto {
  @ApiProperty({
    description: 'Họ tên khách hàng',
    example: 'Nguyễn Văn A',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  name: string;

  @ApiProperty({
    description: 'Email đăng nhập',
    example: 'customer@example.com',
  })
  @IsEmail()
  @MaxLength(191)
  email: string;

  @ApiProperty({ description: 'Số điện thoại', example: '0901234567' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  phone: string;

  @ApiProperty({
    description: 'Mật khẩu',
    example: 'Customer@123',
    minLength: 8,
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  @Matches(STRONG_PASSWORD_PATTERN, { message: STRONG_PASSWORD_MESSAGE })
  password: string;

  @ApiProperty({
    description: 'Xác nhận mật khẩu',
    example: 'Customer@123',
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  confirmPassword: string;
}
