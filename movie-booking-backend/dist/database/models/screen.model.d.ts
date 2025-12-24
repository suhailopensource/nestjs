import { Model } from 'sequelize-typescript';
import { Theatre } from './theatre.model';
import { Seat } from './seat.model';
import { Show } from './show.model';
export declare class Screen extends Model<Screen> {
    id: string;
    theatreId: string;
    theatre?: Theatre;
    name: string;
    totalRows: number;
    totalCols: number;
    seats?: Seat[];
    shows?: Show[];
}
