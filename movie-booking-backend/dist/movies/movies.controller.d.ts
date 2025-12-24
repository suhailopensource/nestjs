import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    list(): Promise<import("../database/models").Movie[]>;
    get(id: string): Promise<import("../database/models").Movie>;
    create(dto: CreateMovieDto): Promise<import("../database/models").Movie>;
}
