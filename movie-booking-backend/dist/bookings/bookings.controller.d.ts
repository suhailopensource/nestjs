import type { AuthUser } from '../common/decorators/current-user.decorator';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    list(user: AuthUser): Promise<import("../database/models").Booking[]>;
    get(user: AuthUser, id: string): Promise<import("../database/models").Booking | null>;
    createHold(user: AuthUser, dto: CreateBookingDto): Promise<import("../database/models").Booking>;
    confirm(user: AuthUser, id: string): Promise<import("../database/models").Booking>;
    cancel(user: AuthUser, id: string): Promise<import("../database/models").Booking>;
}
