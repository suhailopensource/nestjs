import { IsDateString, IsInt, IsString, Min } from 'class-validator';

export class CreateShowDto {
  @IsString()
  movieId!: string;

  @IsString()
  screenId!: string;

  @IsDateString()
  startsAt!: string;

  @IsDateString()
  endsAt!: string;

  @IsInt()
  @Min(0)
  basePrice!: number;
}
