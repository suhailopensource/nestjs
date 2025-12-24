import { Model } from 'sequelize-typescript';
import { Booking } from './booking.model';
export declare class Payment extends Model<Payment> {
    id: string;
    bookingId: string;
    booking?: Booking;
    provider: string;
    status: 'PENDING' | 'PAID' | 'FAILED';
    amount: number;
    reference: string | null;
}
