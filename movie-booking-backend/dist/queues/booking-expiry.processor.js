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
var BookingExpiryProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingExpiryProcessor = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const bullmq_1 = require("@nestjs/bullmq");
const sequelize_typescript_1 = require("sequelize-typescript");
const models_1 = require("../database/models");
const booking_status_enum_1 = require("../common/enums/booking-status.enum");
let BookingExpiryProcessor = BookingExpiryProcessor_1 = class BookingExpiryProcessor extends bullmq_1.WorkerHost {
    sequelize;
    bookingModel;
    bookingSeatModel;
    logger = new common_1.Logger(BookingExpiryProcessor_1.name);
    constructor(sequelize, bookingModel, bookingSeatModel) {
        super();
        this.sequelize = sequelize;
        this.bookingModel = bookingModel;
        this.bookingSeatModel = bookingSeatModel;
    }
    async process(job) {
        const bookingId = job.data.bookingId;
        await this.sequelize.transaction(async (tx) => {
            const booking = await this.bookingModel.findByPk(bookingId, {
                transaction: tx,
            });
            if (!booking)
                return;
            if (booking.status !== booking_status_enum_1.BookingStatus.HELD)
                return;
            await booking.update({ status: booking_status_enum_1.BookingStatus.EXPIRED }, { transaction: tx });
            await this.bookingSeatModel.destroy({
                where: { bookingId },
                transaction: tx,
            });
        });
        this.logger.log(`Expired booking ${bookingId}`);
    }
};
exports.BookingExpiryProcessor = BookingExpiryProcessor;
exports.BookingExpiryProcessor = BookingExpiryProcessor = BookingExpiryProcessor_1 = __decorate([
    (0, bullmq_1.Processor)('booking-expiry'),
    (0, common_1.Injectable)(),
    __param(1, (0, sequelize_1.InjectModel)(models_1.Booking)),
    __param(2, (0, sequelize_1.InjectModel)(models_1.BookingSeat)),
    __metadata("design:paramtypes", [sequelize_typescript_1.Sequelize, Object, Object])
], BookingExpiryProcessor);
//# sourceMappingURL=booking-expiry.processor.js.map