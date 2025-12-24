import { Movie } from '../database/models';
import { CreateMovieDto } from './dto/create-movie.dto';
export declare class MoviesService {
    private readonly movieModel;
    constructor(movieModel: typeof Movie);
    list(): Promise<Movie[]>;
    get(id: string): Promise<Movie>;
    create(dto: CreateMovieDto): Promise<Movie>;
}
