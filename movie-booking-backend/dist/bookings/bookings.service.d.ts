import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import { Sequelize } from 'sequelize-typescript';
import { Booking, BookingSeat, Payment, Seat, Show } from '../database/models';
import type { AppConfig } from '../config/app-config.type';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly config;
    private readonly sequelize;
    private readonly bookingExpiryQueue;
    private readonly bookingModel;
    private readonly bookingSeatModel;
    private readonly showModel;
    private readonly seatModel;
    private readonly paymentModel;
    constructor(config: ConfigService<AppConfig>, sequelize: Sequelize, bookingExpiryQueue: Queue, bookingModel: typeof Booking, bookingSeatModel: typeof BookingSeat, showModel: typeof Show, seatModel: typeof Seat, paymentModel: typeof Payment);
    createHold(userId: string, dto: CreateBookingDto): Promise<Booking>;
    confirm(userId: string, bookingId: string): Promise<Booking>;
    cancel(userId: string, bookingId: string): Promise<Booking>;
    getMyBooking(userId: string, bookingId: string): Promise<Booking | null>;
    listMyBookings(userId: string): Promise<Booking[]>;
}
