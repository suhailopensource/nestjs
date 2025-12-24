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
exports.MoviesService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const models_1 = require("../database/models");
let MoviesService = class MoviesService {
    movieModel;
    constructor(movieModel) {
        this.movieModel = movieModel;
    }
    list() {
        return this.movieModel.findAll({ order: [['createdAt', 'DESC']] });
    }
    async get(id) {
        const movie = await this.movieModel.findByPk(id);
        if (!movie)
            throw new common_1.NotFoundException('Movie not found');
        return movie;
    }
    create(dto) {
        return this.movieModel.create({
            title: dto.title,
            description: dto.description ?? null,
            durationMins: dto.durationMins,
            language: dto.language ?? null,
            rating: dto.rating ?? null,
        });
    }
};
exports.MoviesService = MoviesService;
exports.MoviesService = MoviesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(models_1.Movie)),
    __metadata("design:paramtypes", [Object])
], MoviesService);
//# sourceMappingURL=movies.service.js.map