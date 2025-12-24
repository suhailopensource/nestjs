import { Model } from 'sequelize-typescript';
import { Booking } from './booking.model';
import { Show } from './show.model';
import { Seat } from './seat.model';
export declare class BookingSeat extends Model<BookingSeat> {
    id: string;
    bookingId: string;
    booking?: Booking;
    showId: string;
    show?: Show;
    seatId: string;
    seat?: Seat;
    price: number;
}
