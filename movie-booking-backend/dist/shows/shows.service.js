"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShowsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const models_1 = require("../database/models");
const booking_status_enum_1 = require("../common/enums/booking-status.enum");
let ShowsService = class ShowsService {
    showModel;
    movieModel;
    screenModel;
    seatModel;
    bookingSeatModel;
    bookingModel;
    constructor(showModel, movieModel, screenModel, seatModel, bookingSeatModel, bookingModel) {
        this.showModel = showModel;
        this.movieModel = movieModel;
        this.screenModel = screenModel;
        this.seatModel = seatModel;
        this.bookingSeatModel = bookingSeatModel;
        this.bookingModel = bookingModel;
    }
    list(filters) {
        return this.showModel.findAll({
            where: {
                ...(filters.movieId ? { movieId: filters.movieId } : {}),
                ...(filters.screenId ? { screenId: filters.screenId } : {}),
            },
            include: [models_1.Movie, models_1.Screen],
            order: [['startsAt', 'ASC']],
        });
    }
    async create(dto) {
        const movie = await this.movieModel.findByPk(dto.movieId);
        if (!movie)
            throw new common_1.NotFoundException('Movie not found');
        const screen = await this.screenModel.findByPk(dto.screenId);
        if (!screen)
            throw new common_1.NotFoundException('Screen not found');
        return this.showModel.create({
            movieId: movie.id,
            screenId: screen.id,
            startsAt: new Date(dto.startsAt),
            endsAt: new Date(dto.endsAt),
            basePrice: dto.basePrice,
        });
    }
    async getSeatAvailability(showId) {
        const show = await this.showModel.findByPk(showId);
        if (!show)
            throw new common_1.NotFoundException('Show not found');
        const seats = await this.seatModel.findAll({
            where: { screenId: show.screenId },
            order: [
                ['row', 'ASC'],
                ['col', 'ASC'],
            ],
        });
        const bookedSeats = await this.bookingSeatModel.findAll({
            attributes: ['seatId'],
            where: { showId },
            include: [
                {
                    model: this.bookingModel,
                    required: true,
                    attributes: [],
                    where: {
                        status: { [sequelize_2.Op.in]: [booking_status_enum_1.BookingStatus.HELD, booking_status_enum_1.BookingStatus.CONFIRMED] },
                    },
                },
            ],
        });
        const bookedSeatIds = new Set(bookedSeats.map((s) => s.seatId));
        return seats.map((s) => ({
            id: s.id,
            row: s.row,
            col: s.col,
            type: s.type,
            isAvailable: !bookedSeatIds.has(s.id),
        }));
    }
};
exports.ShowsService = ShowsService;
exports.ShowsService = ShowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(models_1.Show)),
    __param(1, (0, sequelize_1.InjectModel)(models_1.Movie)),
    __param(2, (0, sequelize_1.InjectModel)(models_1.Screen)),
    __param(3, (0, sequelize_1.InjectModel)(models_1.Seat)),
    __param(4, (0, sequelize_1.InjectModel)(models_1.BookingSeat)),
    __param(5, (0, sequelize_1.InjectModel)(models_1.Booking)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object])
], ShowsService);
//# sourceMappingURL=shows.service.js.map