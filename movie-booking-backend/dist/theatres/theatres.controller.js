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
exports.TheatresController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_screen_dto_1 = require("./dto/create-screen.dto");
const create_theatre_dto_1 = require("./dto/create-theatre.dto");
const generate_seats_dto_1 = require("./dto/generate-seats.dto");
const theatres_service_1 = require("./theatres.service");
let TheatresController = class TheatresController {
    theatresService;
    constructor(theatresService) {
        this.theatresService = theatresService;
    }
    list() {
        return this.theatresService.listTheatres();
    }
    createTheatre(dto) {
        return this.theatresService.createTheatre(dto);
    }
    createScreen(theatreId, dto) {
        return this.theatresService.createScreen(theatreId, dto);
    }
    generateSeats(screenId, dto) {
        return this.theatresService.generateSeats(screenId, dto.defaultType ?? 'REGULAR');
    }
};
exports.TheatresController = TheatresController;
__decorate([
    (0, common_1.Get)('theatres'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TheatresController.prototype, "list", null);
__decorate([
    (0, common_1.Post)('theatres'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_theatre_dto_1.CreateTheatreDto]),
    __metadata("design:returntype", void 0)
], TheatresController.prototype, "createTheatre", null);
__decorate([
    (0, common_1.Post)('theatres/:theatreId/screens'),
    __param(0, (0, common_1.Param)('theatreId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_screen_dto_1.CreateScreenDto]),
    __metadata("design:returntype", void 0)
], TheatresController.prototype, "createScreen", null);
__decorate([
    (0, common_1.Post)('screens/:screenId/seats/generate'),
    __param(0, (0, common_1.Param)('screenId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, generate_seats_dto_1.GenerateSeatsDto]),
    __metadata("design:returntype", void 0)
], TheatresController.prototype, "generateSeats", null);
exports.TheatresController = TheatresController = __decorate([
    (0, swagger_1.ApiTags)('theatres'),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [theatres_service_1.TheatresService])
], TheatresController);
//# sourceMappingURL=theatres.controller.js.map