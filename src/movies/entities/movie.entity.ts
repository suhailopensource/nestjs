import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table
export class Movie extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @Column({
    type: DataType.TEXT,
  })
  description: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  releaseDate: Date;

  @Column({
    type: DataType.FLOAT,
    allowNull: false,
  })
  ticketPrice: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  totalSeats: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  availableSeats: number;
}
