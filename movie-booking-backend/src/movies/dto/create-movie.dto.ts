import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsInt()
  @Min(1)
  durationMins!: number;

  @IsOptional()
  @IsString()
  language?: string;

  @IsOptional()
  @IsString()
  rating?: string;
}
