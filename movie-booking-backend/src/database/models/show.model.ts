import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  AllowNull,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { Movie } from './movie.model';
import { Screen } from './screen.model';
import { Booking } from './booking.model';

@Table({ tableName: 'shows', timestamps: true, underscored: true })
export class Show extends Model<Show> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Movie)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare movieId: string;

  @BelongsTo(() => Movie)
  declare movie?: Movie;

  @ForeignKey(() => Screen)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare screenId: string;

  @BelongsTo(() => Screen)
  declare screen?: Screen;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare startsAt: Date;

  @AllowNull(false)
  @Column(DataType.DATE)
  declare endsAt: Date;

  @AllowNull(false)
  @Default(0)
  @Column(DataType.INTEGER)
  declare basePrice: number;

  @HasMany(() => Booking)
  declare bookings?: Booking[];
}
