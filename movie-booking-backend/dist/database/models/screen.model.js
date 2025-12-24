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
exports.Screen = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const theatre_model_1 = require("./theatre.model");
const seat_model_1 = require("./seat.model");
const show_model_1 = require("./show.model");
let Screen = class Screen extends sequelize_typescript_1.Model {
};
exports.Screen = Screen;
__decorate([
    sequelize_typescript_1.PrimaryKey,
    (0, sequelize_typescript_1.Default)(sequelize_typescript_1.DataType.UUIDV4),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Screen.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => theatre_model_1.Theatre),
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.UUID),
    __metadata("design:type", String)
], Screen.prototype, "theatreId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => theatre_model_1.Theatre),
    __metadata("design:type", theatre_model_1.Theatre)
], Screen.prototype, "theatre", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.STRING),
    __metadata("design:type", String)
], Screen.prototype, "name", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Screen.prototype, "totalRows", void 0);
__decorate([
    (0, sequelize_typescript_1.AllowNull)(false),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], Screen.prototype, "totalCols", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => seat_model_1.Seat),
    __metadata("design:type", Array)
], Screen.prototype, "seats", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => show_model_1.Show),
    __metadata("design:type", Array)
], Screen.prototype, "shows", void 0);
exports.Screen = Screen = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'screens', timestamps: true, underscored: true })
], Screen);
//# sourceMappingURL=screen.model.js.map