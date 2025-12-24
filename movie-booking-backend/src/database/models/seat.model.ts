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
import { Screen } from './screen.model';

@Table({ tableName: 'seats', timestamps: true, underscored: true })
export class Seat extends Model<Seat> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Index({ name: 'uniq_screen_seat', unique: true })
  @ForeignKey(() => Screen)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare screenId: string;

  @BelongsTo(() => Screen)
  declare screen?: Screen;

  @Index({ name: 'uniq_screen_seat', unique: true })
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare row: number;

  @Index({ name: 'uniq_screen_seat', unique: true })
  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare col: number;

  @AllowNull(false)
  @Default('REGULAR')
  @Column(DataType.STRING)
  declare type: 'REGULAR' | 'VIP';
}
