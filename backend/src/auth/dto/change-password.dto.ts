import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

const STRONG_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/;

export class ChangePasswordDto {
  @ApiProperty({
    description: 'Mật khẩu hiện tại',
    example: 'Current@123',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(72)
  currentPassword: string;

  @ApiProperty({
    description:
      'Mật khẩu mới, tối thiểu 8 ký tự gồm chữ hoa, chữ thường, số và ký tự đặc biệt',
    example: 'NewPass@123',
    minLength: 8,
  })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  @Matches(STRONG_PASSWORD_PATTERN, {
    message:
      'Mật khẩu mới phải có chữ hoa, chữ thường, số và ký tự đặc biệt.',
  })
  newPassword: string;

  @ApiProperty({
    description: 'Xác nhận mật khẩu mới',
    example: 'NewPass@123',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  confirmPassword: string;
}
