import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateShowDto } from './dto/create-show.dto';
import { ShowsService } from './shows.service';

@ApiTags('shows')
@Controller('shows')
export class ShowsController {
  constructor(private readonly showsService: ShowsService) {}

  @Get()
  list(
    @Query('movieId') movieId?: string,
    @Query('screenId') screenId?: string,
  ) {
    return this.showsService.list({ movieId, screenId });
  }

  @Post()
  create(@Body() dto: CreateShowDto) {
    return this.showsService.create(dto);
  }

  @Get(':id/seats')
  seats(@Param('id') id: string) {
    return this.showsService.getSeatAvailability(id);
  }
}
