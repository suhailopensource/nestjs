import { Model } from 'sequelize-typescript';
import { Booking } from './booking.model';
export declare class User extends Model<User> {
    id: string;
    email: string;
    passwordHash: string;
    role: 'USER' | 'ADMIN';
    bookings?: Booking[];
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
