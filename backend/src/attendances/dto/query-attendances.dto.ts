import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class QueryAttendancesDto extends PaginationDto {
  @ApiPropertyOptional({ example: 'staff-id' })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  staffId?: string;
}
