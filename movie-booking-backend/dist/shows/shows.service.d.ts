import { Booking, BookingSeat, Movie, Screen, Seat, Show } from '../database/models';
import { CreateShowDto } from './dto/create-show.dto';
export declare class ShowsService {
    private readonly showModel;
    private readonly movieModel;
    private readonly screenModel;
    private readonly seatModel;
    private readonly bookingSeatModel;
    private readonly bookingModel;
    constructor(showModel: typeof Show, movieModel: typeof Movie, screenModel: typeof Screen, seatModel: typeof Seat, bookingSeatModel: typeof BookingSeat, bookingModel: typeof Booking);
    list(filters: {
        movieId?: string;
        screenId?: string;
    }): Promise<Show[]>;
    create(dto: CreateShowDto): Promise<Show>;
    getSeatAvailability(showId: string): Promise<{
        id: string;
        row: number;
        col: number;
        type: "REGULAR" | "VIP";
        isAvailable: boolean;
    }[]>;
}
