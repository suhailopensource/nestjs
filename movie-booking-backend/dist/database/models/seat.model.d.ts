import { Model } from 'sequelize-typescript';
import { Screen } from './screen.model';
export declare class Seat extends Model<Seat> {
    id: string;
    screenId: string;
    screen?: Screen;
    row: number;
    col: number;
    type: 'REGULAR' | 'VIP';
}
