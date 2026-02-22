"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StageApplicationService = void 0;
class StageApplicationService {
    constructor(port) {
        this.port = port;
    }
    createStage(stage) {
        return __awaiter(this, void 0, void 0, function* () {
            // Validación para saber si la etapa existe
            const existingStage = yield this.port.getStageByName(stage.name);
            if (!existingStage) {
                return yield this.port.createStage(stage);
            }
            throw new Error(`La etapa con nombre '${stage.name}' ya existe.`);
        });
    }
    getStageById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getStageById(id);
        });
    }
    getStageByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getStageByName(name);
        });
    }
    getAllStages() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getAllStages();
        });
    }
    updateStage(id, stage) {
        return __awaiter(this, void 0, void 0, function* () {
            // Validación para saber si la etapa existe
            const existingStage = yield this.port.getStageById(id);
            if (!existingStage) {
                throw new Error(`La etapa con ID '${id}' no fue encontrada.`);
            }
            // Impedir el cambio, garantizar un nombre único si se actualiza.
            if (stage.name && stage.name !== existingStage.name) {
                const conflictStage = yield this.port.getStageByName(stage.name);
                if (conflictStage) {
                    throw new Error(`La etapa con nombre '${stage.name}' ya existe.`);
                }
            }
            return yield this.port.updateStage(id, stage);
        });
    }
    deleteStage(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingStage = yield this.port.getStageById(id);
            if (!existingStage) {
                throw new Error(`La etapa con ID '${id}' no fue encontrada.`);
            }
            return yield this.port.deleteStage(id);
        });
    }
}
exports.StageApplicationService = StageApplicationService;
//# sourceMappingURL=StageApplicationService.js.map