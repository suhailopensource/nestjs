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
  HasOne,
} from 'sequelize-typescript';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { User } from './user.model';
import { Show } from './show.model';
import { BookingSeat } from './booking-seat.model';
import { Payment } from './payment.model';

@Table({ tableName: 'bookings', timestamps: true, underscored: true })
export class Booking extends Model<Booking> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare userId: string;

  @BelongsTo(() => User)
  declare user?: User;

  @ForeignKey(() => Show)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare showId: string;

  @BelongsTo(() => Show)
  declare show?: Show;

  @AllowNull(false)
  @Default(BookingStatus.HELD)
  @Column(DataType.ENUM(...Object.values(BookingStatus)))
  declare status: BookingStatus;

  @AllowNull(false)
  @Default(0)
  @Column(DataType.INTEGER)
  declare totalAmount: number;

  @AllowNull(true)
  @Column(DataType.DATE)
  declare expiresAt: Date | null;

  @HasMany(() => BookingSeat)
  declare seats?: BookingSeat[];

  @HasOne(() => Payment)
  declare payment?: Payment;
}
