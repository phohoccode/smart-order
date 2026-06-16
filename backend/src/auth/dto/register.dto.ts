import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ description: 'Họ tên khách hàng', example: 'Nguyễn Văn A' })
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

  @ApiProperty({ description: 'Mật khẩu', example: '123456', minLength: 6 })
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  password: string;

  @ApiProperty({ description: 'Xác nhận mật khẩu', example: '123456' })
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  confirmPassword: string;
}
