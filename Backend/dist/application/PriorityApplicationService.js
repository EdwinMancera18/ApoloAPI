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
exports.PriorityApplicationService = void 0;
class PriorityApplicationService {
    constructor(port) {
        this.port = port;
    }
    createPriority(priority) {
        return __awaiter(this, void 0, void 0, function* () {
            // Validación para saber si la prioridad existe
            const existingPriority = yield this.port.getPriorityByName(priority.name);
            if (!existingPriority) {
                return yield this.port.createPriority(priority);
            }
            throw new Error(`La prioridad con nombre '${priority.name}' ya existe.`);
        });
    }
    getPriorityById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getPriorityById(id);
        });
    }
    getPriorityByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getPriorityByName(name);
        });
    }
    getAllPriorities() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getAllPriorities();
        });
    }
    updatePriority(id, priority) {
        return __awaiter(this, void 0, void 0, function* () {
            //Validación para saber si la prioridad existe
            const existingPriority = yield this.port.getPriorityById(id);
            if (!existingPriority) {
                throw new Error(`La prioridad con ID '${id}' no fue encontrada.`);
            }
            // Impedir el cambio, garantizar un nombre único si se actualiza.
            if (priority.name && priority.name !== existingPriority.name) {
                const conflictPriority = yield this.port.getPriorityByName(priority.name);
                if (conflictPriority) {
                    throw new Error(`La prioridad con nombre '${priority.name}' ya existe.`);
                }
            }
            return yield this.port.updatePriority(id, priority);
        });
    }
    deletePriority(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingPriority = yield this.port.getPriorityById(id);
            if (!existingPriority) {
                throw new Error(`La prioridad con ID '${id}' no fue encontrada.`);
            }
            return yield this.port.deletePriority(id);
        });
    }
}
exports.PriorityApplicationService = PriorityApplicationService;
//# sourceMappingURL=PriorityApplicationService.js.map