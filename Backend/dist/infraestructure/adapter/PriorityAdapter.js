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
exports.PriorityAdapter = void 0;
const Priority_1 = require("../entities/Priority");
const data_base_1 = require("../config/data-base");
class PriorityAdapter {
    constructor() {
        this.priorityRepository = data_base_1.AppDataSource.getRepository(Priority_1.Priority);
    }
    toDomain(priority) {
        return {
            id: priority.id,
            index: priority.index,
            name: priority.name,
        };
    }
    toEntity(priority) {
        const priorityEntity = new Priority_1.Priority();
        priorityEntity.name = priority.name;
        priorityEntity.index = priority.index;
        return priorityEntity;
    }
    createPriority(priority) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newPriority = this.toEntity(priority);
                const savedPriority = yield this.priorityRepository.save(newPriority);
                return savedPriority.id;
            }
            catch (error) {
                console.log("Error creando la prioridad:", error);
                throw new Error("Error creando la prioridad");
            }
        });
    }
    getPriorityById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const priority = yield this.priorityRepository.findOne({ where: { id: id } });
                return priority ? this.toDomain(priority) : null;
            }
            catch (error) {
                console.log("Error buscando la prioridad por el ID:", error);
                throw new Error("Error buscando la prioridad por el ID");
            }
        });
    }
    getPriorityByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const priority = yield this.priorityRepository.findOne({ where: { name: name } });
                return priority ? this.toDomain(priority) : null;
            }
            catch (error) {
                console.log("Error buscando la prioridad por el nombre:", error);
                throw new Error("Error buscando la prioridad por el nombre");
            }
        });
    }
    getAllPriorities() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const priorities = yield this.priorityRepository.find();
                return priorities.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando todos los usuarios:", error);
                throw new Error("Error buscando todos los usuarios");
            }
        });
    }
    updatePriority(id, priority) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            try {
                const existingPriority = yield this.priorityRepository.findOne({ where: { id: id } });
                if (!existingPriority) {
                    throw new Error("Prioridad no encontrada.");
                }
                //Actualizamos los atributos enviados.
                Object.assign(existingPriority, {
                    name: (_a = priority.name) !== null && _a !== void 0 ? _a : existingPriority.name,
                    index: (_b = priority.index) !== null && _b !== void 0 ? _b : existingPriority.index,
                });
                yield this.priorityRepository.save(existingPriority);
                return true;
            }
            catch (error) {
                console.log("Error actualizando la prioridad:", error);
                throw new Error("Error actualizando la prioridad");
            }
        });
    }
    deletePriority(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingPriority = yield this.priorityRepository.findOne({ where: { id: id } });
                if (!existingPriority) {
                    throw new Error("Prioridad no encontrada.");
                }
                Object.assign(existingPriority, {});
                yield this.priorityRepository.save(existingPriority);
                return true;
            }
            catch (error) {
                console.log("Error eliminando la prioridad:", error);
                throw new Error("Error eliminando la prioridad");
            }
        });
    }
}
exports.PriorityAdapter = PriorityAdapter;
//# sourceMappingURL=PriorityAdapter.js.map