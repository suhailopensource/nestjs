import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { UniqueConstraintError } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { BookingStatus } from '../common/enums/booking-status.enum';
import { Booking, BookingSeat, Payment, Seat, Show } from '../database/models';
import type { AppConfig } from '../config/app-config.type';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    private readonly config: ConfigService<AppConfig>,
    private readonly sequelize: Sequelize,
    @InjectQueue('booking-expiry') private readonly bookingExpiryQueue: Queue,
    @InjectModel(Booking) private readonly bookingModel: typeof Booking,
    @InjectModel(BookingSeat)
    private readonly bookingSeatModel: typeof BookingSeat,
    @InjectModel(Show) private readonly showModel: typeof Show,
    @InjectModel(Seat) private readonly seatModel: typeof Seat,
    @InjectModel(Payment) private readonly paymentModel: typeof Payment,
  ) {}

  async createHold(userId: string, dto: CreateBookingDto) {
    const show = await this.showModel.findByPk(dto.showId);
    if (!show) throw new NotFoundException('Show not found');

    const seats = await this.seatModel.findAll({
      where: { id: dto.seatIds, screenId: show.screenId },
    });
    if (seats.length !== dto.seatIds.length) {
      throw new BadRequestException(
        'One or more seats are invalid for this show',
      );
    }

    const bookingConfig = this.config.getOrThrow('booking', { infer: true });
    const holdMinutes = bookingConfig.holdMinutes;
    const expiresAt = new Date(Date.now() + holdMinutes * 60_000);
    const price = show.basePrice;
    const totalAmount = price * dto.seatIds.length;

    const booking = await this.sequelize.transaction(async (tx) => {
      const created = await this.bookingModel.create(
        {
          userId,
          showId: show.id,
          status: BookingStatus.HELD,
          totalAmount,
          expiresAt,
        } as any,
        { transaction: tx },
      );
      try {
        await this.bookingSeatModel.bulkCreate(
          dto.seatIds.map((seatId) => ({
            bookingId: created.id,
            showId: show.id,
            seatId,
            price,
          })) as any,
          { transaction: tx },
        );
      } catch (e: unknown) {
        if (e instanceof UniqueConstraintError) {
          throw new ConflictException(
            'One or more seats are already held/booked',
          );
        }
        throw e;
      }
      return created;
    });

    await this.bookingExpiryQueue.add(
      'expire',
      { bookingId: booking.id },
      {
        jobId: booking.id,
        delay: holdMinutes * 60_000,
        removeOnComplete: true,
        removeOnFail: true,
      },
    );

    return booking;
  }

  async confirm(userId: string, bookingId: string) {
    const booking = await this.bookingModel.findOne({
      where: { id: bookingId, userId },
    });
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.status !== BookingStatus.HELD) {
      throw new ConflictException(
        `Booking cannot be confirmed (status=${booking.status})`,
      );
    }

    await this.sequelize.transaction(async (tx) => {
      await booking.update(
        { status: BookingStatus.CONFIRMED, expiresAt: null },
        { transaction: tx },
      );
      await this.paymentModel.create(
        {
          bookingId: booking.id,
          provider: 'MOCK',
          status: 'PAID',
          amount: booking.totalAmount,
          reference: `mock_${booking.id}`,
        } as any,
        { transaction: tx },
      );
    });

    const job = await this.bookingExpiryQueue.getJob(booking.id);
    await job?.remove();

    return booking.reload({ include: [BookingSeat, Payment] });
  }

  async cancel(userId: string, bookingId: string) {
    const booking = await this.bookingModel.findOne({
      where: { id: bookingId, userId },
    });
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.status !== BookingStatus.HELD) {
      throw new ConflictException(
        `Booking cannot be cancelled (status=${booking.status})`,
      );
    }

    await this.sequelize.transaction(async (tx) => {
      await booking.update(
        { status: BookingStatus.CANCELLED },
        { transaction: tx },
      );
      await this.bookingSeatModel.destroy({
        where: { bookingId },
        transaction: tx,
      });
    });

    const job = await this.bookingExpiryQueue.getJob(booking.id);
    await job?.remove();

    return booking;
  }

  getMyBooking(userId: string, bookingId: string) {
    return this.bookingModel.findOne({
      where: { id: bookingId, userId },
      include: [BookingSeat, Payment, Show],
    });
  }

  listMyBookings(userId: string) {
    return this.bookingModel.findAll({
      where: { userId },
      include: [BookingSeat, Payment, Show],
      order: [['createdAt', 'DESC']],
    });
  }
}
