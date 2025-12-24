import { Model } from 'sequelize-typescript';
import { Screen } from './screen.model';
export declare class Theatre extends Model<Theatre> {
    id: string;
    name: string;
    city: string | null;
    screens?: Screen[];
}
