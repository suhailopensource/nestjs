import { IsOptional, IsString } from 'class-validator';

export class CreateTheatreDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  city?: string;
}
