import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Screen, Seat, Theatre } from '../database/models';
import { CreateScreenDto } from './dto/create-screen.dto';
import { CreateTheatreDto } from './dto/create-theatre.dto';

@Injectable()
export class TheatresService {
  constructor(
    private readonly sequelize: Sequelize,
    @InjectModel(Theatre) private readonly theatreModel: typeof Theatre,
    @InjectModel(Screen) private readonly screenModel: typeof Screen,
    @InjectModel(Seat) private readonly seatModel: typeof Seat,
  ) {}

  listTheatres() {
    return this.theatreModel.findAll({ include: [Screen] });
  }

  createTheatre(dto: CreateTheatreDto) {
    return this.theatreModel.create({
      name: dto.name,
      city: dto.city ?? null,
    } as any);
  }

  async createScreen(theatreId: string, dto: CreateScreenDto) {
    const theatre = await this.theatreModel.findByPk(theatreId);
    if (!theatre) throw new NotFoundException('Theatre not found');
    return this.screenModel.create({
      theatreId: theatre.id,
      name: dto.name,
      totalRows: dto.totalRows,
      totalCols: dto.totalCols,
    } as any);
  }

  async generateSeats(
    screenId: string,
    defaultType: 'REGULAR' | 'VIP' = 'REGULAR',
  ) {
    const screen = await this.screenModel.findByPk(screenId);
    if (!screen) throw new NotFoundException('Screen not found');

    const seats: any[] = [];
    for (let r = 1; r <= screen.totalRows; r++) {
      for (let c = 1; c <= screen.totalCols; c++) {
        seats.push({ screenId: screen.id, row: r, col: c, type: defaultType });
      }
    }

    await this.sequelize.transaction(async (tx) => {
      await this.seatModel.bulkCreate(seats, {
        transaction: tx,
        ignoreDuplicates: true,
      });
    });

    return this.seatModel.findAll({
      where: { screenId: screen.id },
      order: [
        ['row', 'ASC'],
        ['col', 'ASC'],
      ],
    });
  }
}
