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
exports.ShowsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_show_dto_1 = require("./dto/create-show.dto");
const shows_service_1 = require("./shows.service");
let ShowsController = class ShowsController {
    showsService;
    constructor(showsService) {
        this.showsService = showsService;
    }
    list(movieId, screenId) {
        return this.showsService.list({ movieId, screenId });
    }
    create(dto) {
        return this.showsService.create(dto);
    }
    seats(id) {
        return this.showsService.getSeatAvailability(id);
    }
};
exports.ShowsController = ShowsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('movieId')),
    __param(1, (0, common_1.Query)('screenId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_show_dto_1.CreateShowDto]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(':id/seats'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShowsController.prototype, "seats", null);
exports.ShowsController = ShowsController = __decorate([
    (0, swagger_1.ApiTags)('shows'),
    (0, common_1.Controller)('shows'),
    __metadata("design:paramtypes", [shows_service_1.ShowsService])
], ShowsController);
//# sourceMappingURL=shows.controller.js.map