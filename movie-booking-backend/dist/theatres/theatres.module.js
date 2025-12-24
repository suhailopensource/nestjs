"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TheatresModule = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const models_1 = require("../database/models");
const theatres_controller_1 = require("./theatres.controller");
const theatres_service_1 = require("./theatres.service");
let TheatresModule = class TheatresModule {
};
exports.TheatresModule = TheatresModule;
exports.TheatresModule = TheatresModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([models_1.Theatre, models_1.Screen, models_1.Seat])],
        controllers: [theatres_controller_1.TheatresController],
        providers: [theatres_service_1.TheatresService],
        exports: [theatres_service_1.TheatresService],
    })
], TheatresModule);
//# sourceMappingURL=theatres.module.js.map