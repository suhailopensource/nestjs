import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { BullModule } from '@nestjs/bullmq';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from './entities/booking.entity';
import { BookingProcessor } from './booking.processor';
import { MoviesModule } from '../movies/movies.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Booking]),
    BullModule.registerQueue({
      name: 'booking',
    }),
    MoviesModule,
  ],
  controllers: [BookingsController],
  providers: [BookingsService, BookingProcessor],
})
export class BookingsModule {}
