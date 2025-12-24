import { IsDateString, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  description: string;

  @IsDateString()
  releaseDate: Date;

  @IsNumber()
  @Min(0)
  ticketPrice: number;

  @IsNumber()
  @Min(0)
  totalSeats: number;

  @IsNumber()
  @Min(0)
  availableSeats: number;
}
