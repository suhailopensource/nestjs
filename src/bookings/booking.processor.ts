import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Booking, BookingStatus } from './entities/booking.entity';
import { Movie } from '../movies/entities/movie.entity';
import { CreateBookingDto } from './dto/create-booking.dto';

@Processor('booking')
export class BookingProcessor extends WorkerHost {
  constructor(
    @InjectModel(Booking) private bookingModel: typeof Booking,
    @InjectModel(Movie) private movieModel: typeof Movie,
    private sequelize: Sequelize,
  ) {
    super();
  }

  async process(job: Job<CreateBookingDto>) {
    const { movieId, userId, seatCount } = job.data;
    console.log(`Processing booking for movie ${movieId}, user ${userId}, seats ${seatCount}`);
    
    // Start transaction
    const t = await this.sequelize.transaction();

    try {
      // Lock the movie row
      const movie = await this.movieModel.findByPk(movieId, { 
        transaction: t, 
        lock: t.LOCK.UPDATE 
      });

      if (!movie) {
        throw new Error('Movie not found');
      }

      if (movie.availableSeats < seatCount) {
        throw new Error('Not enough seats');
      }

      // Update seats
      await movie.update({ 
        availableSeats: movie.availableSeats - seatCount 
      }, { transaction: t });

      // Create booking
      const booking = await this.bookingModel.create({
        movieId,
        userId,
        seatCount,
        status: BookingStatus.CONFIRMED,
      }, { transaction: t });

      await t.commit();
      console.log(`Booking confirmed: ${booking.id}`);
      return booking;

    } catch (error) {
      await t.rollback();
      console.error(`Booking failed: ${error.message}`);
      
      // Log failed booking (outside of the rolled-back transaction)
      try {
        await this.bookingModel.create({
          movieId,
          userId,
          seatCount,
          status: BookingStatus.FAILED,
        });
      } catch (logError) {
        console.error('Could not log failed booking', logError);
      }
      
      throw error; // Let BullMQ know the job failed
    }
  }
}
