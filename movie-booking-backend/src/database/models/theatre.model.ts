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
import { Screen } from './screen.model';

@Table({ tableName: 'theatres', timestamps: true, underscored: true })
export class Theatre extends Model<Theatre> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare name: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  declare city: string | null;

  @HasMany(() => Screen)
  declare screens?: Screen[];
}
