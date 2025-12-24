import { IsIn, IsOptional, IsString } from 'class-validator';

export class GenerateSeatsDto {
  @IsOptional()
  @IsString()
  @IsIn(['REGULAR', 'VIP'])
  defaultType?: 'REGULAR' | 'VIP';
}
