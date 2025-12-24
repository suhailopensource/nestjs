import { CreateScreenDto } from './dto/create-screen.dto';
import { CreateTheatreDto } from './dto/create-theatre.dto';
import { GenerateSeatsDto } from './dto/generate-seats.dto';
import { TheatresService } from './theatres.service';
export declare class TheatresController {
    private readonly theatresService;
    constructor(theatresService: TheatresService);
    list(): Promise<import("../database/models").Theatre[]>;
    createTheatre(dto: CreateTheatreDto): Promise<import("../database/models").Theatre>;
    createScreen(theatreId: string, dto: CreateScreenDto): Promise<import("../database/models").Screen>;
    generateSeats(screenId: string, dto: GenerateSeatsDto): Promise<import("../database/models").Seat[]>;
}
