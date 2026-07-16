import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import {
  STRONG_PASSWORD_MAX_LENGTH,
  STRONG_PASSWORD_MESSAGE,
  STRONG_PASSWORD_MIN_LENGTH,
  STRONG_PASSWORD_PATTERN,
} from '../../common/validators/strong-password';

export class ResetPasswordDto {
  @ApiProperty({
    description: 'Reset token từ email',
    example: 'raw-reset-token',
  })
  @IsString()
  @MinLength(32)
  token: string;

  @ApiProperty({
    description: 'Mật khẩu mới',
    example: 'NewPass@123',
    minLength: 8,
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  @Matches(STRONG_PASSWORD_PATTERN, { message: STRONG_PASSWORD_MESSAGE })
  password: string;

  @ApiProperty({
    description: 'Xác nhận mật khẩu mới',
    example: 'NewPass@123',
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  confirmPassword: string;
}
