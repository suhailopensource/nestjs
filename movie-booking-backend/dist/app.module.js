"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const bullmq_1 = require("@nestjs/bullmq");
const config_2 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const configuration_1 = require("./config/configuration");
const models_1 = require("./database/models");
const auth_module_1 = require("./auth/auth.module");
const movies_module_1 = require("./movies/movies.module");
const theatres_module_1 = require("./theatres/theatres.module");
const shows_module_1 = require("./shows/shows.module");
const bookings_module_1 = require("./bookings/bookings.module");
const queues_module_1 = require("./queues/queues.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                cache: true,
                load: [configuration_1.configuration],
            }),
            sequelize_1.SequelizeModule.forRootAsync({
                inject: [config_2.ConfigService],
                useFactory: (config) => {
                    const db = config.getOrThrow('db');
                    const nodeEnv = config.getOrThrow('nodeEnv');
                    return {
                        dialect: 'postgres',
                        host: db.host,
                        port: db.port,
                        username: db.user,
                        password: db.password,
                        database: db.name,
                        models: models_1.models,
                        autoLoadModels: true,
                        synchronize: nodeEnv !== 'production',
                        logging: nodeEnv === 'development' ? console.log : false,
                    };
                },
            }),
            bullmq_1.BullModule.forRootAsync({
                inject: [config_2.ConfigService],
                useFactory: (config) => {
                    const redis = config.getOrThrow('redis');
                    return {
                        connection: {
                            host: redis.host,
                            port: redis.port,
                        },
                    };
                },
            }),
            queues_module_1.QueuesModule,
            auth_module_1.AuthModule,
            movies_module_1.MoviesModule,
            theatres_module_1.TheatresModule,
            shows_module_1.ShowsModule,
            bookings_module_1.BookingsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map