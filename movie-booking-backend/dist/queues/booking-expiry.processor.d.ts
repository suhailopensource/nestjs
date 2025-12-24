import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Sequelize } from 'sequelize-typescript';
import { Booking, BookingSeat } from '../database/models';
export declare class BookingExpiryProcessor extends WorkerHost {
    private readonly sequelize;
    private readonly bookingModel;
    private readonly bookingSeatModel;
    private readonly logger;
    constructor(sequelize: Sequelize, bookingModel: typeof Booking, bookingSeatModel: typeof BookingSeat);
    process(job: Job<{
        bookingId: string;
    }>): Promise<void>;
}
