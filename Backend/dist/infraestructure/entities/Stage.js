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
exports.Stage = void 0;
const typeorm_1 = require("typeorm");
const Activity_1 = require("./Activity");
let Stage = class Stage {
};
exports.Stage = Stage;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)() // Llave Primaria (PK)
    ,
    __metadata("design:type", Number)
], Stage.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int" }),
    __metadata("design:type", Number)
], Stage.prototype, "index", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", length: 64 }),
    __metadata("design:type", String)
], Stage.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => Activity_1.Activity, activity => activity.stage),
    __metadata("design:type", Array)
], Stage.prototype, "activities", void 0);
exports.Stage = Stage = __decorate([
    (0, typeorm_1.Entity)()
], Stage);
//# sourceMappingURL=Stage.js.map