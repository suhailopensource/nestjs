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
import { Screen } from './screen.model';

@Table({
  tableName: 'seats',
  timestamps: true,
  underscored: true,
  indexes: [
    // IMPORTANT: Use DB column names when underscored=true.
    // Otherwise Sequelize may try to create an index on "screenId" (non-existent),
    // instead of "screen_id".
    { name: 'uniq_screen_seat', unique: true, fields: ['screen_id', 'row', 'col'] },
  ],
})
export class Seat extends Model<Seat> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Screen)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare screenId: string;

  @BelongsTo(() => Screen)
  declare screen?: Screen;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare row: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare col: number;

  @AllowNull(false)
  @Default('REGULAR')
  @Column(DataType.STRING)
  declare type: 'REGULAR' | 'VIP';
}
