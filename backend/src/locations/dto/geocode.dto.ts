import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class GeocodeDto {
  @ApiProperty({
    example: 'Hòa Tân, Châu Thành, Đồng Tháp',
    description: 'Địa chỉ cần lấy tọa độ',
  })
  @IsString()
  @MaxLength(500)
  address!: string;
}
