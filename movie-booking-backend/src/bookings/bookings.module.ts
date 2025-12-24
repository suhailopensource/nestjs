import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Booking, BookingSeat, Payment, Seat, Show } from '../database/models';
import { QueuesModule } from '../queues/queues.module';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

@Module({
  imports: [
    QueuesModule,
    SequelizeModule.forFeature([Booking, BookingSeat, Show, Seat, Payment]),
  ],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}
