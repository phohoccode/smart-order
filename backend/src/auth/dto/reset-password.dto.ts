import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @ApiProperty({
    description: 'Reset token từ email',
    example: 'raw-reset-token',
  })
  @IsString()
  @MinLength(32)
  token: string;

  @ApiProperty({ description: 'Mật khẩu mới', example: '123456', minLength: 6 })
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  password: string;

  @ApiProperty({ description: 'Xác nhận mật khẩu mới', example: '123456' })
  @IsString()
  @MinLength(6)
  @MaxLength(72)
  confirmPassword: string;
}
