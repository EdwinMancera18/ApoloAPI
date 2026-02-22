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
exports.ActivityAdapter = void 0;
const Activity_1 = require("../entities/Activity");
const data_base_1 = require("../config/data-base");
class ActivityAdapter {
    constructor() {
        this.activityRepository = data_base_1.AppDataSource.getRepository(Activity_1.Activity);
    }
    toDomain(activity) {
        return {
            id: activity.id,
            projectId: activity.project_id,
            priorityId: activity.priority_id,
            stageId: activity.stage_id,
            name: activity.name,
            description: activity.description,
            cancelled: activity.cancelled,
        };
    }
    toEntity(activity) {
        const activityEntity = new Activity_1.Activity();
        activityEntity.project_id = activity.projectId;
        activityEntity.priority_id = activity.priorityId;
        activityEntity.stage_id = activity.stageId;
        activityEntity.name = activity.name;
        activityEntity.description = activity.description;
        activityEntity.cancelled = activity.cancelled;
        return activityEntity;
    }
    createActivity(activity) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newActivity = this.toEntity(activity);
                const savedActivity = yield this.activityRepository.save(newActivity);
                return savedActivity.id;
            }
            catch (error) {
                console.log("Error creando la actividad:", error);
                throw new Error("Error creando la actividad");
            }
        });
    }
    getActivityById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activity = yield this.activityRepository.findOne({ where: { id: id } });
                return activity ? this.toDomain(activity) : null;
            }
            catch (error) {
                console.log("Error buscando la actividad por el ID:", error);
                throw new Error("Error buscando la actividad por el ID");
            }
        });
    }
    getActivityByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activity = yield this.activityRepository.findOne({ where: { name: name } });
                return activity ? this.toDomain(activity) : null;
            }
            catch (error) {
                console.log("Error buscando la actividad por el nombre:", error);
                throw new Error("Error buscando la actividad por el nombre");
            }
        });
    }
    updateActivity(id, activity) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e, _f;
            try {
                const existingActivity = yield this.activityRepository.findOne({ where: { id: id } });
                if (!existingActivity) {
                    throw new Error("Actividad no encontrada");
                }
                //Actualizamos los atributos enviados.
                Object.assign(existingActivity, {
                    project_id: (_a = activity.projectId) !== null && _a !== void 0 ? _a : existingActivity.project_id,
                    priority_id: (_b = activity.priorityId) !== null && _b !== void 0 ? _b : existingActivity.priority_id,
                    stage_id: (_c = activity.stageId) !== null && _c !== void 0 ? _c : existingActivity.stage_id,
                    name: (_d = activity.name) !== null && _d !== void 0 ? _d : existingActivity.name,
                    description: (_e = activity.description) !== null && _e !== void 0 ? _e : existingActivity.description,
                    cancelled: (_f = activity.cancelled) !== null && _f !== void 0 ? _f : existingActivity.cancelled,
                });
                yield this.activityRepository.save(existingActivity);
                return true;
            }
            catch (error) {
                console.log("Error actualizando la actividad:", error);
                throw new Error("Error actualizando la actividad");
            }
        });
    }
    deleteActivity(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingActivity = yield this.activityRepository.findOne({ where: { id: id } });
                if (!existingActivity) {
                    throw new Error("Actividad no encontrada.");
                }
                Object.assign(existingActivity, {
                    cancelled: 1
                });
                yield this.activityRepository.save(existingActivity);
                return true;
            }
            catch (error) {
                console.log("Error eliminando la actividad:", error);
                throw new Error("Error eliminando la actividad");
            }
        });
    }
    getAllActivities() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.activityRepository.find();
                return activities.map(this.toDomain);
            }
            catch (error) {
                console.log("Error obteniendo todas las actividades:", error);
                throw new Error("Error obteniendo todas las actividades");
            }
        });
    }
    getActivitiesByProjectId(projectId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.activityRepository.find({ where: { project_id: projectId } });
                return activities.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando actividades por el ID del proyecto:", error);
                throw new Error("Error buscando actividades por el ID del proyecto");
            }
        });
    }
    getActivitiesByPriorityId(priorityId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.activityRepository.find({ where: { priority_id: priorityId } });
                return activities.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando actividades por el ID de prioridad:", error);
                throw new Error("Error buscando actividades por el ID de prioridad");
            }
        });
    }
    getActivitiesByStageId(stageId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.activityRepository.find({ where: { stage_id: stageId } });
                return activities.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando actividades por el ID de etapa:", error);
                throw new Error("Error buscando actividades por el ID de etapa");
            }
        });
    }
}
exports.ActivityAdapter = ActivityAdapter;
//# sourceMappingURL=ActivityAdapter.js.map