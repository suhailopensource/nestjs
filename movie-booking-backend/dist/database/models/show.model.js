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
exports.Show = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const movie_model_1 = require("./movie.model");
const screen_model_1 = require("./screen.model");
const booking_model_1 = require("./booking.model");
let Show = class Show extends sequelize_typescript_1.Model {
};
exports.Show = Show;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Show.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => movie_model_1.Movie),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Show.prototype, "movieId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => movie_model_1.Movie),
    __metadata("design:type", movie_model_1.Movie)
], Show.prototype, "movie", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => screen_model_1.Screen),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Show.prototype, "screenId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => screen_model_1.Screen),
    __metadata("design:type", screen_model_1.Screen)
], Show.prototype, "screen", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.DATE),
    __metadata("design:type", Date)
], Show.prototype, "startsAt", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.DATE),
    __metadata("design:type", Date)
], Show.prototype, "endsAt", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Default)(0),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Show.prototype, "basePrice", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => booking_model_1.Booking),
    __metadata("design:type", Array)
], Show.prototype, "bookings", void 0);
exports.Show = Show = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'shows', timestamps: true, underscored: true })
], Show);
//# sourceMappingURL=show.model.js.map