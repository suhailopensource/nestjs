import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { configuration } from './config/configuration';
import type { AppConfig } from './config/app-config.type';
import { models } from './database/models';
import { AuthModule } from './auth/auth.module';
import { MoviesModule } from './movies/movies.module';
import { TheatresModule } from './theatres/theatres.module';
import { ShowsModule } from './shows/shows.module';
import { BookingsModule } from './bookings/bookings.module';
import { QueuesModule } from './queues/queues.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [configuration],
    }),
    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<AppConfig>) => {
        const db = config.getOrThrow('db');
        const nodeEnv = config.getOrThrow('nodeEnv');
        return {
          dialect: 'postgres',
          host: db.host,
          port: db.port,
          username: db.user,
          password: db.password,
          database: db.name,
          models,
          autoLoadModels: true,
          synchronize: nodeEnv !== 'production',
          logging: nodeEnv === 'development' ? console.log : false,
        };
      },
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<AppConfig>) => {
        const redis = config.getOrThrow('redis');
        return {
          connection: {
            host: redis.host,
            port: redis.port,
          },
        };
      },
    }),
    QueuesModule,
    AuthModule,
    MoviesModule,
    TheatresModule,
    ShowsModule,
    BookingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
