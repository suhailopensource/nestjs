import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Screen, Seat, Theatre } from '../database/models';
import { TheatresController } from './theatres.controller';
import { TheatresService } from './theatres.service';

@Module({
  imports: [SequelizeModule.forFeature([Theatre, Screen, Seat])],
  controllers: [TheatresController],
  providers: [TheatresService],
  exports: [TheatresService],
})
export class TheatresModule {}
