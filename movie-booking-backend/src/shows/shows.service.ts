import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import {
  Booking,
  BookingSeat,
  Movie,
  Screen,
  Seat,
  Show,
} from '../database/models';
import { BookingStatus } from '../common/enums/booking-status.enum';
import { CreateShowDto } from './dto/create-show.dto';

@Injectable()
export class ShowsService {
  constructor(
    @InjectModel(Show) private readonly showModel: typeof Show,
    @InjectModel(Movie) private readonly movieModel: typeof Movie,
    @InjectModel(Screen) private readonly screenModel: typeof Screen,
    @InjectModel(Seat) private readonly seatModel: typeof Seat,
    @InjectModel(BookingSeat)
    private readonly bookingSeatModel: typeof BookingSeat,
    @InjectModel(Booking) private readonly bookingModel: typeof Booking,
  ) {}

  list(filters: { movieId?: string; screenId?: string }) {
    return this.showModel.findAll({
      where: {
        ...(filters.movieId ? { movieId: filters.movieId } : {}),
        ...(filters.screenId ? { screenId: filters.screenId } : {}),
      },
      include: [Movie, Screen],
      order: [['startsAt', 'ASC']],
    });
  }

  async create(dto: CreateShowDto) {
    const movie = await this.movieModel.findByPk(dto.movieId);
    if (!movie) throw new NotFoundException('Movie not found');
    const screen = await this.screenModel.findByPk(dto.screenId);
    if (!screen) throw new NotFoundException('Screen not found');

    return this.showModel.create({
      movieId: movie.id,
      screenId: screen.id,
      startsAt: new Date(dto.startsAt),
      endsAt: new Date(dto.endsAt),
      basePrice: dto.basePrice,
    } as any);
  }

  async getSeatAvailability(showId: string) {
    const show = await this.showModel.findByPk(showId);
    if (!show) throw new NotFoundException('Show not found');

    const seats = await this.seatModel.findAll({
      where: { screenId: show.screenId },
      order: [
        ['row', 'ASC'],
        ['col', 'ASC'],
      ],
    });

    const bookedSeats = await this.bookingSeatModel.findAll({
      attributes: ['seatId'],
      where: { showId },
      include: [
        {
          model: this.bookingModel,
          required: true,
          attributes: [],
          where: {
            status: { [Op.in]: [BookingStatus.HELD, BookingStatus.CONFIRMED] },
          },
        },
      ],
    });
    const bookedSeatIds = new Set(bookedSeats.map((s) => s.seatId));

    return seats.map((s) => ({
      id: s.id,
      row: s.row,
      col: s.col,
      type: s.type,
      isAvailable: !bookedSeatIds.has(s.id),
    }));
  }
}
