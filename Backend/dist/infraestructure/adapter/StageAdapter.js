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
exports.StageAdapter = void 0;
const Stage_1 = require("../entities/Stage");
const data_base_1 = require("../config/data-base");
class StageAdapter {
    constructor() {
        this.stageRepository = data_base_1.AppDataSource.getRepository(Stage_1.Stage);
    }
    toDomain(stage) {
        return {
            id: stage.id,
            index: stage.index,
            name: stage.name,
        };
    }
    toEntity(stage) {
        const stageEntity = new Stage_1.Stage();
        stageEntity.name = stage.name;
        stageEntity.index = stage.index;
        return stageEntity;
    }
    createStage(stage) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newStage = this.toEntity(stage);
                const savedStage = yield this.stageRepository.save(newStage);
                return savedStage.id;
            }
            catch (error) {
                console.log("Error creando la etapa:", error);
                throw new Error("Error creando la etapa");
            }
        });
    }
    getStageById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const stage = yield this.stageRepository.findOne({ where: { id: id } });
                return stage ? this.toDomain(stage) : null;
            }
            catch (error) {
                console.log("Error buscando la etapa por el ID:", error);
                throw new Error("Error buscando la etapa por el ID");
            }
        });
    }
    getStageByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const stage = yield this.stageRepository.findOne({ where: { name: name } });
                return stage ? this.toDomain(stage) : null;
            }
            catch (error) {
                console.log("Error buscando la etapa por el nombre:", error);
                throw new Error("Error buscando la etapa por el nombre");
            }
        });
    }
    getAllStages() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const stages = yield this.stageRepository.find();
                return stages.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando todos los usuarios:", error);
                throw new Error("Error buscando todos los usuarios");
            }
        });
    }
    updateStage(id, stage) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            try {
                const existingStage = yield this.stageRepository.findOne({ where: { id: id } });
                if (!existingStage) {
                    throw new Error("Etapa no encontrada.");
                }
                //Actualizamos los atributos enviados.
                Object.assign(existingStage, {
                    name: (_a = stage.name) !== null && _a !== void 0 ? _a : existingStage.name,
                    index: (_b = stage.index) !== null && _b !== void 0 ? _b : existingStage.index,
                });
                yield this.stageRepository.save(existingStage);
                return true;
            }
            catch (error) {
                console.log("Error actualizando la etapa:", error);
                throw new Error("Error actualizando la etapa");
            }
        });
    }
    deleteStage(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingStage = yield this.stageRepository.findOne({ where: { id: id } });
                if (!existingStage) {
                    throw new Error("Etapa no encontrada.");
                }
                yield this.stageRepository.remove(existingStage);
                return true;
            }
            catch (error) {
                console.log("Error eliminando la etapa:", error);
                throw new Error("Error eliminando la etapa");
            }
        });
    }
}
exports.StageAdapter = StageAdapter;
//# sourceMappingURL=StageAdapter.js.map