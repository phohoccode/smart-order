import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import {
  STRONG_PASSWORD_MAX_LENGTH,
  STRONG_PASSWORD_MESSAGE,
  STRONG_PASSWORD_MIN_LENGTH,
  STRONG_PASSWORD_PATTERN,
} from '../../common/validators/strong-password';

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Mật khẩu hiện tại',
    example: 'Current@123',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  currentPassword: string;

  @ApiProperty({
    description:
      'Mật khẩu mới, tối thiểu 8 ký tự gồm chữ hoa, chữ thường, số và ký tự đặc biệt',
    example: 'NewPass@123',
    minLength: 8,
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  @Matches(STRONG_PASSWORD_PATTERN, { message: STRONG_PASSWORD_MESSAGE })
  newPassword: string;

  @ApiProperty({
    description: 'Xác nhận mật khẩu mới',
    example: 'NewPass@123',
  })
  @IsString()
  @MinLength(STRONG_PASSWORD_MIN_LENGTH)
  @MaxLength(STRONG_PASSWORD_MAX_LENGTH)
  confirmPassword: string;
}
