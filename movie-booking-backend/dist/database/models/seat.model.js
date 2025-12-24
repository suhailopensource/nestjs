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
exports.Seat = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const screen_model_1 = require("./screen.model");
let Seat = class Seat extends sequelize_typescript_1.Model {
};
exports.Seat = Seat;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Seat.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'uniq_screen_seat', unique: true }),
    (0, sequelize_typescript_1.ForeignKey)(() => screen_model_1.Screen),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Seat.prototype, "screenId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => screen_model_1.Screen),
    __metadata("design:type", screen_model_1.Screen)
], Seat.prototype, "screen", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'uniq_screen_seat', unique: true }),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Seat.prototype, "row", void 0);
__decorate([
    (0, sequelize_typescript_1.Index)({ name: 'uniq_screen_seat', unique: true }),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Seat.prototype, "col", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Default)('REGULAR'),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.STRING),
    __metadata("design:type", String)
], Seat.prototype, "type", void 0);
exports.Seat = Seat = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'seats', timestamps: true, underscored: true })
], Seat);
//# sourceMappingURL=seat.model.js.map