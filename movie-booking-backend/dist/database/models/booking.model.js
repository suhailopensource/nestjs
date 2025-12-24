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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const booking_status_enum_1 = require("../../common/enums/booking-status.enum");
const user_model_1 = require("./user.model");
const show_model_1 = require("./show.model");
const booking_seat_model_1 = require("./booking-seat.model");
const payment_model_1 = require("./payment.model");
let Booking = class Booking extends sequelize_typescript_1.Model {
};
exports.Booking = Booking;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Booking.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => user_model_1.User),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Booking.prototype, "userId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => user_model_1.User),
    __metadata("design:type", user_model_1.User)
], Booking.prototype, "user", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => show_model_1.Show),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Booking.prototype, "showId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => show_model_1.Show),
    __metadata("design:type", show_model_1.Show)
], Booking.prototype, "show", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Default)(booking_status_enum_1.BookingStatus.HELD),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.ENUM(...Object.values(booking_status_enum_1.BookingStatus))),
    __metadata("design:type", String)
], Booking.prototype, "status", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Default)(0),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Booking.prototype, "totalAmount", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(true),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.DATE),
    __metadata("design:type", Object)
], Booking.prototype, "expiresAt", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => booking_seat_model_1.BookingSeat),
    __metadata("design:type", Array)
], Booking.prototype, "seats", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => payment_model_1.Payment),
    __metadata("design:type", payment_model_1.Payment)
], Booking.prototype, "payment", void 0);
exports.Booking = Booking = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'bookings', timestamps: true, underscored: true })
], Booking);
//# sourceMappingURL=booking.model.js.map