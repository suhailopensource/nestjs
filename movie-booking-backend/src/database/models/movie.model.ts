import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  AllowNull,
  HasMany,
} from 'sequelize-typescript';
import { Show } from './show.model';

@Table({ tableName: 'movies', timestamps: true, underscored: true })
export class Movie extends Model<Movie> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare title: string;

  @AllowNull(true)
  @Column(DataType.TEXT)
  declare description: string | null;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare durationMins: number;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare language: string | null;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare rating: string | null;

  @HasMany(() => Show)
  declare shows?: Show[];
}
