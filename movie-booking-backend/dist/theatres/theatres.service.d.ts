import { Sequelize } from 'sequelize-typescript';
import { Screen, Seat, Theatre } from '../database/models';
import { CreateScreenDto } from './dto/create-screen.dto';
import { CreateTheatreDto } from './dto/create-theatre.dto';
export declare class TheatresService {
    private readonly sequelize;
    private readonly theatreModel;
    private readonly screenModel;
    private readonly seatModel;
    constructor(sequelize: Sequelize, theatreModel: typeof Theatre, screenModel: typeof Screen, seatModel: typeof Seat);
    listTheatres(): Promise<Theatre[]>;
    createTheatre(dto: CreateTheatreDto): Promise<Theatre>;
    createScreen(theatreId: string, dto: CreateScreenDto): Promise<Screen>;
    generateSeats(screenId: string, defaultType?: 'REGULAR' | 'VIP'): Promise<Seat[]>;
}
