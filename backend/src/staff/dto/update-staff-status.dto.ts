import { UserStatus } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateStaffStatusDto {
  @IsEnum(UserStatus)
  status: UserStatus;
}
