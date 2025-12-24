import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectModel(Movie)
    private movieModel: typeof Movie,
  ) {}

  create(createMovieDto: CreateMovieDto) {
    return this.movieModel.create(createMovieDto as any);
  }

  findAll() {
    return this.movieModel.findAll();
  }

  findOne(id: number) {
    return this.movieModel.findByPk(id);
  }

  async update(id: number, updateMovieDto: UpdateMovieDto) {
    const [numberOfAffectedRows, [updatedMovie]] = await this.movieModel.update(updateMovieDto, {
      where: { id },
      returning: true,
    });
    return { numberOfAffectedRows, updatedMovie };
  }

  remove(id: number) {
    return this.movieModel.destroy({
      where: { id },
    });
  }
}
