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
} from 'sequelize-typescript';
import { Booking } from './booking.model';

@Table({ tableName: 'payments', timestamps: true, underscored: true })
export class Payment extends Model<Payment> {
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

  @AllowNull(false)
  @Default('MOCK')
  @Column(DataType.STRING)
  declare provider: string;

  @AllowNull(false)
  @Default('PENDING')
  @Column(DataType.STRING)
  declare status: 'PENDING' | 'PAID' | 'FAILED';

  @AllowNull(false)
  @Default(0)
  @Column(DataType.INTEGER)
  declare amount: number;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare reference: string | null;
}
