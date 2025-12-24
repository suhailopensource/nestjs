import { Model } from 'sequelize-typescript';
import { Show } from './show.model';
export declare class Movie extends Model<Movie> {
    id: string;
    title: string;
    description: string | null;
    durationMins: number;
    language: string | null;
    rating: string | null;
    shows?: Show[];
}
