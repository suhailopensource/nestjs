import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateScreenDto } from './dto/create-screen.dto';
import { CreateTheatreDto } from './dto/create-theatre.dto';
import { GenerateSeatsDto } from './dto/generate-seats.dto';
import { TheatresService } from './theatres.service';

@ApiTags('theatres')
@Controller()
export class TheatresController {
  constructor(private readonly theatresService: TheatresService) {}

  @Get('theatres')
  list() {
    return this.theatresService.listTheatres();
  }

  @Post('theatres')
  createTheatre(@Body() dto: CreateTheatreDto) {
    return this.theatresService.createTheatre(dto);
  }

  @Post('theatres/:theatreId/screens')
  createScreen(
    @Param('theatreId') theatreId: string,
    @Body() dto: CreateScreenDto,
  ) {
    return this.theatresService.createScreen(theatreId, dto);
  }

  @Post('screens/:screenId/seats/generate')
  generateSeats(
    @Param('screenId') screenId: string,
    @Body() dto: GenerateSeatsDto,
  ) {
    return this.theatresService.generateSeats(
      screenId,
      dto.defaultType ?? 'REGULAR',
    );
  }
}
