import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import {
  Booking,
  BookingSeat,
  Movie,
  Screen,
  Seat,
  Show,
} from '../database/models';
import { ShowsController } from './shows.controller';
import { ShowsService } from './shows.service';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Show,
      Movie,
      Screen,
      Seat,
      Booking,
      BookingSeat,
    ]),
  ],
  controllers: [ShowsController],
  providers: [ShowsService],
  exports: [ShowsService],
})
export class ShowsModule {}
