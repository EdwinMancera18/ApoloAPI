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
exports.Activity = void 0;
const typeorm_1 = require("typeorm");
const Project_1 = require("./Project");
const Priority_1 = require("./Priority");
const Stage_1 = require("./Stage");
let Activity = class Activity {
};
exports.Activity = Activity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)() // Llave Primaria (PK)
    ,
    __metadata("design:type", Number)
], Activity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", name: "project_id" }),
    __metadata("design:type", Number)
], Activity.prototype, "project_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", name: "priority_id" }),
    __metadata("design:type", Number)
], Activity.prototype, "priority_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", name: "stage_id" }),
    __metadata("design:type", Number)
], Activity.prototype, "stage_id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", length: 64 }),
    __metadata("design:type", String)
], Activity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "text" }),
    __metadata("design:type", String)
], Activity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "tinyint", default: 0 }),
    __metadata("design:type", Number)
], Activity.prototype, "cancelled", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Project_1.Project, project => project.activities),
    (0, typeorm_1.JoinColumn)({ name: "project_id" }) // Llave Foránea (FK) a project.id
    ,
    __metadata("design:type", Project_1.Project)
], Activity.prototype, "project", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Priority_1.Priority, priority => priority.activities),
    (0, typeorm_1.JoinColumn)({ name: "priority_id" }) // Llave Foránea (FK) a priority.id
    ,
    __metadata("design:type", Priority_1.Priority)
], Activity.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => Stage_1.Stage, stage => stage.activities),
    (0, typeorm_1.JoinColumn)({ name: "stage_id" }) // Llave Foránea (FK) a stage.id
    ,
    __metadata("design:type", Stage_1.Stage)
], Activity.prototype, "stage", void 0);
exports.Activity = Activity = __decorate([
    (0, typeorm_1.Entity)()
], Activity);
//# sourceMappingURL=Activity.js.map