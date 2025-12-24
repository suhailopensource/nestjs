import { CreateShowDto } from './dto/create-show.dto';
import { ShowsService } from './shows.service';
export declare class ShowsController {
    private readonly showsService;
    constructor(showsService: ShowsService);
    list(movieId?: string, screenId?: string): Promise<import("../database/models").Show[]>;
    create(dto: CreateShowDto): Promise<import("../database/models").Show>;
    seats(id: string): Promise<{
        id: string;
        row: number;
        col: number;
        type: "REGULAR" | "VIP";
        isAvailable: boolean;
    }[]>;
}
