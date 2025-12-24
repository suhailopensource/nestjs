import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Sequelize } from 'sequelize-typescript';
import { Booking, BookingSeat } from '../database/models';
import { BookingStatus } from '../common/enums/booking-status.enum';

@Processor('booking-expiry')
@Injectable()
export class BookingExpiryProcessor extends WorkerHost {
  private readonly logger = new Logger(BookingExpiryProcessor.name);

  constructor(
    private readonly sequelize: Sequelize,
    @InjectModel(Booking) private readonly bookingModel: typeof Booking,
    @InjectModel(BookingSeat)
    private readonly bookingSeatModel: typeof BookingSeat,
  ) {
    super();
  }

  async process(job: Job<{ bookingId: string }>) {
    const bookingId = job.data.bookingId;

    await this.sequelize.transaction(async (tx) => {
      const booking = await this.bookingModel.findByPk(bookingId, {
        transaction: tx,
      });
      if (!booking) return;
      if (booking.status !== BookingStatus.HELD) return;

      await booking.update(
        { status: BookingStatus.EXPIRED },
        { transaction: tx },
      );
      await this.bookingSeatModel.destroy({
        where: { bookingId },
        transaction: tx,
      });
    });

    this.logger.log(`Expired booking ${bookingId}`);
  }
}
