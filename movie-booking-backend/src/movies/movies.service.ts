import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Movie } from '../database/models';
import { CreateMovieDto } from './dto/create-movie.dto';

@Injectable()
export class MoviesService {
  constructor(@InjectModel(Movie) private readonly movieModel: typeof Movie) {}

  list() {
    return this.movieModel.findAll({ order: [['createdAt', 'DESC']] });
  }

  async get(id: string) {
    const movie = await this.movieModel.findByPk(id);
    if (!movie) throw new NotFoundException('Movie not found');
    return movie;
  }

  create(dto: CreateMovieDto) {
    return this.movieModel.create({
      title: dto.title,
      description: dto.description ?? null,
      durationMins: dto.durationMins,
      language: dto.language ?? null,
      rating: dto.rating ?? null,
    } as any);
  }
}
