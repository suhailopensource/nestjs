import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { InjectModel } from '@nestjs/sequelize';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectQueue('booking') private bookingQueue: Queue,
    @InjectModel(Booking) private bookingModel: typeof Booking,
  ) {}

  async create(createBookingDto: CreateBookingDto) {
    // We add the job to the queue
    await this.bookingQueue.add('process-booking', createBookingDto);
    return { message: 'Booking request received', status: 'pending' };
  }

  findAll() {
    return this.bookingModel.findAll();
  }

  findOne(id: number) {
    return this.bookingModel.findByPk(id);
  }

  update(id: number, updateBookingDto: UpdateBookingDto) {
    return this.bookingModel.update(updateBookingDto, { where: { id } });
  }

  remove(id: number) {
    return this.bookingModel.destroy({ where: { id } });
  }
}
