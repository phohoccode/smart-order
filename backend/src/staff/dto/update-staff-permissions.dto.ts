import { ArrayUnique, IsArray, IsString } from 'class-validator';

export class UpdateStaffPermissionsDto {
  @IsArray()
  @IsString({ each: true })
  @ArrayUnique()
  permissionIds: string[];
}
