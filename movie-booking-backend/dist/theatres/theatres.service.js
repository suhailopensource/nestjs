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
exports.TheatresService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_typescript_1 = require("sequelize-typescript");
const models_1 = require("../database/models");
let TheatresService = class TheatresService {
    sequelize;
    theatreModel;
    screenModel;
    seatModel;
    constructor(sequelize, theatreModel, screenModel, seatModel) {
        this.sequelize = sequelize;
        this.theatreModel = theatreModel;
        this.screenModel = screenModel;
        this.seatModel = seatModel;
    }
    listTheatres() {
        return this.theatreModel.findAll({ include: [models_1.Screen] });
    }
    createTheatre(dto) {
        return this.theatreModel.create({
            name: dto.name,
            city: dto.city ?? null,
        });
    }
    async createScreen(theatreId, dto) {
        const theatre = await this.theatreModel.findByPk(theatreId);
        if (!theatre)
            throw new common_1.NotFoundException('Theatre not found');
        return this.screenModel.create({
            theatreId: theatre.id,
            name: dto.name,
            totalRows: dto.totalRows,
            totalCols: dto.totalCols,
        });
    }
    async generateSeats(screenId, defaultType = 'REGULAR') {
        const screen = await this.screenModel.findByPk(screenId);
        if (!screen)
            throw new common_1.NotFoundException('Screen not found');
        const seats = [];
        for (let r = 1; r <= screen.totalRows; r++) {
            for (let c = 1; c <= screen.totalCols; c++) {
                seats.push({ screenId: screen.id, row: r, col: c, type: defaultType });
            }
        }
        await this.sequelize.transaction(async (tx) => {
            await this.seatModel.bulkCreate(seats, {
                transaction: tx,
                ignoreDuplicates: true,
            });
        });
        return this.seatModel.findAll({
            where: { screenId: screen.id },
            order: [
                ['row', 'ASC'],
                ['col', 'ASC'],
            ],
        });
    }
};
exports.TheatresService = TheatresService;
exports.TheatresService = TheatresService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, sequelize_1.InjectModel)(models_1.Theatre)),
    __param(2, (0, sequelize_1.InjectModel)(models_1.Screen)),
    __param(3, (0, sequelize_1.InjectModel)(models_1.Seat)),
    __metadata("design:paramtypes", [sequelize_typescript_1.Sequelize, Object, Object, Object])
], TheatresService);
//# sourceMappingURL=theatres.service.js.map