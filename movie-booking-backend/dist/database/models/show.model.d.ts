import { Model } from 'sequelize-typescript';
import { Movie } from './movie.model';
import { Screen } from './screen.model';
import { Booking } from './booking.model';
export declare class Show extends Model<Show> {
    id: string;
    movieId: string;
    movie?: Movie;
    screenId: string;
    screen?: Screen;
    startsAt: Date;
    endsAt: Date;
    basePrice: number;
    bookings?: Booking[];
}
