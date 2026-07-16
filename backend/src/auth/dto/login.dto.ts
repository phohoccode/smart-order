import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: 'Email hoặc số điện thoại',
    example: 'admin@example.com',
  })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    description: 'Mật khẩu',
    example: 'Admin@123',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password: string;
}
