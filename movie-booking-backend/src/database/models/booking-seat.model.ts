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
  Index,
} from 'sequelize-typescript';
import { Booking } from './booking.model';
import { Show } from './show.model';
import { Seat } from './seat.model';

@Table({ tableName: 'booking_seats', timestamps: true, underscored: true })
export class BookingSeat extends Model<BookingSeat> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Booking)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare bookingId: string;

  @BelongsTo(() => Booking)
  declare booking?: Booking;

  @Index({ name: 'uniq_show_seat', unique: true })
  @ForeignKey(() => Show)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare showId: string;

  @BelongsTo(() => Show)
  declare show?: Show;

  @Index({ name: 'uniq_show_seat', unique: true })
  @ForeignKey(() => Seat)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare seatId: string;

  @BelongsTo(() => Seat)
  declare seat?: Seat;

  @AllowNull(false)
  @Default(0)
  @Column(DataType.INTEGER)
  declare price: number;
}
