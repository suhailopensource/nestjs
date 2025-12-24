import { Model } from 'sequelize-typescript';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { User } from './user.model';
import { Show } from './show.model';
import { BookingSeat } from './booking-seat.model';
import { Payment } from './payment.model';
export declare class Booking extends Model<Booking> {
    id: string;
    userId: string;
    user?: User;
    showId: string;
    show?: Show;
    status: BookingStatus;
    totalAmount: number;
    expiresAt: Date | null;
    seats?: BookingSeat[];
    payment?: Payment;
}
