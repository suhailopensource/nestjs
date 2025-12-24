import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { SequelizeModule } from '@nestjs/sequelize';
import { Booking, BookingSeat } from '../database/models';
import { BookingExpiryProcessor } from './booking-expiry.processor';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'booking-expiry',
    }),
    SequelizeModule.forFeature([Booking, BookingSeat]),
  ],
  providers: [BookingExpiryProcessor],
  exports: [BullModule],
})
export class QueuesModule {}
