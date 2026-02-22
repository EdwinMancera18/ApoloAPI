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
exports.ActivityApplicationService = void 0;
class ActivityApplicationService {
    constructor(port, projectPort, priorityPort, stagePort) {
        this.port = port;
        this.projectPort = projectPort;
        this.priorityPort = priorityPort;
        this.stagePort = stagePort;
    }
    createActivity(activity) {
        return __awaiter(this, void 0, void 0, function* () {
            // Validación para saber si el proyecto, prioridad y etapa existen
            const existingProject = yield this.projectPort.getProjectById(activity.projectId);
            if (!existingProject) {
                throw new Error(`Proyecto con ID ${activity.projectId} no encontrado`);
            }
            const existingPriority = yield this.priorityPort.getPriorityById(activity.priorityId);
            if (!existingPriority) {
                throw new Error(`Prioridad con ID ${activity.priorityId} no encontrada`);
            }
            const existingStage = yield this.stagePort.getStageById(activity.stageId);
            if (!existingStage) {
                throw new Error(`Etapa con ID ${activity.stageId} no encontrada`);
            }
            // Validación para saber si el nombre de la actividad ya existe
            const existingActivity = yield this.port.getActivityByName(activity.name);
            if (existingActivity) {
                throw new Error("Ya existe una actividad con ese nombre");
            }
            return yield this.port.createActivity(activity);
        });
    }
    getActivityById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getActivityById(id);
        });
    }
    getActivityByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getActivityByName(name);
        });
    }
    updateActivity(id, activity) {
        return __awaiter(this, void 0, void 0, function* () {
            // Validación para saber si la actividad existe
            const existingActivity = yield this.port.getActivityById(id);
            if (!existingActivity) {
                throw new Error("Actividad no encontrada");
            }
            if (activity.name) {
                const nameTaken = yield this.port.getActivityByName(activity.name);
                if (nameTaken && nameTaken.id !== id) {
                    throw new Error("El nombre de la actividad ya existe");
                }
            }
            return yield this.port.updateActivity(id, activity);
        });
    }
    deleteActivity(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingActivity = yield this.port.getActivityById(id);
            if (!existingActivity) {
                throw new Error("Actividad no encontrada");
            }
            return yield this.port.deleteActivity(id);
        });
    }
    getAllActivities() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getAllActivities();
        });
    }
    getActivitiesByProjectId(projectId) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingProject = yield this.projectPort.getProjectById(projectId);
            if (!existingProject) {
                throw new Error(`Proyecto con ID ${projectId} no encontrado`);
            }
            return yield this.port.getActivitiesByProjectId(projectId);
        });
    }
    getActivitiesByPriorityId(priorityId) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingPriority = yield this.priorityPort.getPriorityById(priorityId);
            if (!existingPriority) {
                throw new Error(`Prioridad con ID ${priorityId} no encontrada`);
            }
            return yield this.port.getActivitiesByPriorityId(priorityId);
        });
    }
    getActivitiesByStageId(stageId) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingStage = yield this.stagePort.getStageById(stageId);
            if (!existingStage) {
                throw new Error(`Etapa con ID ${stageId} no encontrada`);
            }
            return yield this.port.getActivitiesByStageId(stageId);
        });
    }
}
exports.ActivityApplicationService = ActivityApplicationService;
//# sourceMappingURL=ActivityApplicationService.js.map