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
import { Theatre } from './theatre.model';
import { Seat } from './seat.model';
import { Show } from './show.model';

@Table({ tableName: 'screens', timestamps: true, underscored: true })
export class Screen extends Model<Screen> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Theatre)
  @AllowNull(false)
  @Column(DataType.UUID)
  declare theatreId: string;

  @BelongsTo(() => Theatre)
  declare theatre?: Theatre;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare totalRows: number;

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare totalCols: number;

  @HasMany(() => Seat)
  declare seats?: Seat[];

  @HasMany(() => Show)
  declare shows?: Show[];
}
