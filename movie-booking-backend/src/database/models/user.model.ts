import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  AllowNull,
  Unique,
  HasMany,
} from 'sequelize-typescript';
import { Booking } from './booking.model';

@Table({ tableName: 'users', timestamps: true, underscored: true })
export class User extends Model<User> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @AllowNull(false)
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare passwordHash: string;

  @AllowNull(false)
  @Default('USER')
  @Column(DataType.STRING)
  declare role: 'USER' | 'ADMIN';

  @HasMany(() => Booking)
  declare bookings?: Booking[];

  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}
