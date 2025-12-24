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
exports.BookingSeat = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const booking_model_1 = require("./booking.model");
const show_model_1 = require("./show.model");
const seat_model_1 = require("./seat.model");
let BookingSeat = class BookingSeat extends sequelize_typescript_1.Model {
};
exports.BookingSeat = BookingSeat;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], BookingSeat.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => booking_model_1.Booking),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], BookingSeat.prototype, "bookingId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => booking_model_1.Booking),
    __metadata("design:type", booking_model_1.Booking)
], BookingSeat.prototype, "booking", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'uniq_show_seat', unique: true }),
    (0, sequelize_typescript_1.ForeignKey)(() => show_model_1.Show),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], BookingSeat.prototype, "showId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => show_model_1.Show),
    __metadata("design:type", show_model_1.Show)
], BookingSeat.prototype, "show", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'uniq_show_seat', unique: true }),
    (0, sequelize_typescript_1.ForeignKey)(() => seat_model_1.Seat),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], BookingSeat.prototype, "seatId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => seat_model_1.Seat),
    __metadata("design:type", seat_model_1.Seat)
], BookingSeat.prototype, "seat", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Default)(0),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], BookingSeat.prototype, "price", void 0);
exports.BookingSeat = BookingSeat = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'booking_seats', timestamps: true, underscored: true })
], BookingSeat);
//# sourceMappingURL=booking-seat.model.js.map