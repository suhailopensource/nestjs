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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const sequelize_2 = require("sequelize");
const sequelize_typescript_1 = require("sequelize-typescript");
const booking_status_enum_1 = require("../common/enums/booking-status.enum");
const models_1 = require("../database/models");
let BookingsService = class BookingsService {
    config;
    sequelize;
    bookingExpiryQueue;
    bookingModel;
    bookingSeatModel;
    showModel;
    seatModel;
    paymentModel;
    constructor(config, sequelize, bookingExpiryQueue, bookingModel, bookingSeatModel, showModel, seatModel, paymentModel) {
        this.config = config;
        this.sequelize = sequelize;
        this.bookingExpiryQueue = bookingExpiryQueue;
        this.bookingModel = bookingModel;
        this.bookingSeatModel = bookingSeatModel;
        this.showModel = showModel;
        this.seatModel = seatModel;
        this.paymentModel = paymentModel;
    }
    async createHold(userId, dto) {
        const show = await this.showModel.findByPk(dto.showId);
        if (!show)
            throw new common_1.NotFoundException('Show not found');
        const seats = await this.seatModel.findAll({
            where: { id: dto.seatIds, screenId: show.screenId },
        });
        if (seats.length !== dto.seatIds.length) {
            throw new common_1.BadRequestException('One or more seats are invalid for this show');
        }
        const holdMinutes = Number(this.config.getOrThrow('booking').holdMinutes);
        const expiresAt = new Date(Date.now() + holdMinutes * 60_000);
        const price = show.basePrice;
        const totalAmount = price * dto.seatIds.length;
        const booking = await this.sequelize.transaction(async (tx) => {
            const created = await this.bookingModel.create({
                userId,
                showId: show.id,
                status: booking_status_enum_1.BookingStatus.HELD,
                totalAmount,
                expiresAt,
            }, { transaction: tx });
            try {
                await this.bookingSeatModel.bulkCreate(dto.seatIds.map((seatId) => ({
                    bookingId: created.id,
                    showId: show.id,
                    seatId,
                    price,
                })), { transaction: tx });
            }
            catch (e) {
                if (e instanceof sequelize_2.UniqueConstraintError) {
                    throw new common_1.ConflictException('One or more seats are already held/booked');
                }
                throw e;
            }
            return created;
        });
        await this.bookingExpiryQueue.add('expire', { bookingId: booking.id }, {
            jobId: booking.id,
            delay: holdMinutes * 60_000,
            removeOnComplete: true,
            removeOnFail: true,
        });
        return booking;
    }
    async confirm(userId, bookingId) {
        const booking = await this.bookingModel.findOne({
            where: { id: bookingId, userId },
        });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        if (booking.status !== booking_status_enum_1.BookingStatus.HELD) {
            throw new common_1.ConflictException(`Booking cannot be confirmed (status=${booking.status})`);
        }
        await this.sequelize.transaction(async (tx) => {
            await booking.update({ status: booking_status_enum_1.BookingStatus.CONFIRMED, expiresAt: null }, { transaction: tx });
            await this.paymentModel.create({
                bookingId: booking.id,
                provider: 'MOCK',
                status: 'PAID',
                amount: booking.totalAmount,
                reference: `mock_${booking.id}`,
            }, { transaction: tx });
        });
        const job = await this.bookingExpiryQueue.getJob(booking.id);
        await job?.remove();
        return booking.reload({ include: [models_1.BookingSeat, models_1.Payment] });
    }
    async cancel(userId, bookingId) {
        const booking = await this.bookingModel.findOne({
            where: { id: bookingId, userId },
        });
        if (!booking)
            throw new common_1.NotFoundException('Booking not found');
        if (booking.status !== booking_status_enum_1.BookingStatus.HELD) {
            throw new common_1.ConflictException(`Booking cannot be cancelled (status=${booking.status})`);
        }
        await this.sequelize.transaction(async (tx) => {
            await booking.update({ status: booking_status_enum_1.BookingStatus.CANCELLED }, { transaction: tx });
            await this.bookingSeatModel.destroy({
                where: { bookingId },
                transaction: tx,
            });
        });
        const job = await this.bookingExpiryQueue.getJob(booking.id);
        await job?.remove();
        return booking;
    }
    getMyBooking(userId, bookingId) {
        return this.bookingModel.findOne({
            where: { id: bookingId, userId },
            include: [models_1.BookingSeat, models_1.Payment, models_1.Show],
        });
    }
    listMyBookings(userId) {
        return this.bookingModel.findAll({
            where: { userId },
            include: [models_1.BookingSeat, models_1.Payment, models_1.Show],
            order: [['createdAt', 'DESC']],
        });
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, bullmq_1.InjectQueue)('booking-expiry')),
    __param(3, (0, sequelize_1.InjectModel)(models_1.Booking)),
    __param(4, (0, sequelize_1.InjectModel)(models_1.BookingSeat)),
    __param(5, (0, sequelize_1.InjectModel)(models_1.Show)),
    __param(6, (0, sequelize_1.InjectModel)(models_1.Seat)),
    __param(7, (0, sequelize_1.InjectModel)(models_1.Payment)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        sequelize_typescript_1.Sequelize,
        bullmq_2.Queue, Object, Object, Object, Object, Object])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map