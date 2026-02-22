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
exports.ActivityController = void 0;
class ActivityController {
    constructor(app) {
        this.app = app;
    }
    createActivity(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { projectId, priorityId, stageId, name, description } = req.body;
                const pId = parseInt(projectId);
                if (isNaN(pId))
                    return res.status(400).json({ error: "El id de proyecto debe ser un número o id inválido" });
                const prId = parseInt(priorityId);
                if (isNaN(prId))
                    return res.status(400).json({ error: "El id de prioridad debe ser un número o id inválido" });
                const sId = parseInt(stageId);
                if (isNaN(sId))
                    return res.status(400).json({ error: "El id de etapa debe ser un número o id inválido" });
                const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
                if (!nameRegex.test(name.trim()))
                    return res.status(400).json({ message: "El nombre no es válido" });
                const descriptionRegex = /^[[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,500}$/;
                if (!descriptionRegex.test(description.trim()))
                    return res.status(400).json({ message: "La descripción no es válida" });
                const cancelled = 0; // Por defecto, la actividad no está cancelada
                const activity = { projectId, priorityId, stageId, name, description, cancelled };
                const activityId = yield this.app.createActivity(activity);
                return res.status(201).json({ message: "Actividad registrada correctamente", activityId });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error en el server",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el server" });
            }
        });
    }
    getActivityById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const activity = yield this.app.getActivityById(id);
                if (!activity)
                    return res.status(404).json({ error: "Actividad no encontrada" });
                return res.status(200).json(activity);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el servidor" });
            }
        });
    }
    getActivityByName(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { name } = req.params;
                if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(name.trim()))
                    return res.status(400).json({ error: "El nombre no es válido" });
                const activity = yield this.app.getActivityByName(name);
                if (!activity)
                    return res.status(404).json({ error: "Actividad no encontrada" });
                return res.status(200).json(activity);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el servidor" });
            }
        });
    }
    updateActivity(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                let { projectId, priorityId, stageId, name, description, cancelled } = req.body;
                //Validaciones antes de actualizar
                projectId = parseInt(projectId);
                if (isNaN(projectId))
                    return res.status(400).json({ error: "El id de proyecto debe ser un número o id inválido" });
                priorityId = parseInt(priorityId);
                if (isNaN(priorityId))
                    return res.status(400).json({ error: "El id de prioridad debe ser un número o id inválido" });
                stageId = parseInt(stageId);
                if (isNaN(stageId))
                    return res.status(400).json({ error: "El id de etapa debe ser un número o id inválido" });
                const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
                const descriptionRegex = /^[[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,500}$/;
                if (name && !nameRegex.test(name.trim()))
                    return res.status(400).json({ error: "El nombre no es válido" });
                if (description && !descriptionRegex.test(description.trim()))
                    return res.status(400).json({ error: "La descripción no es válida" });
                cancelled = 0;
                const updated = yield this.app.updateActivity(id, {
                    projectId,
                    priorityId,
                    stageId,
                    name,
                    description,
                    cancelled,
                });
                if (!updated)
                    return res.status(404).json({ error: "Actividad no encontrada o sin cambios" });
                return res.status(200).json({ message: "Actividad actualizada con éxito" });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res
                        .status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error interno del servidor" });
            }
        });
    }
    deleteActivity(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const deleted = yield this.app.deleteActivity(id);
                if (!deleted)
                    return res.status(404).json({ error: "Actividad no encontrada" });
                return res.status(200).json({ message: "Actividad cancelada con éxito" });
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al cancelar la actividad",
                });
            }
        });
    }
    getAllActivities(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.app.getAllActivities();
                return res.status(200).json(activities);
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al obtener las actividades"
                });
            }
        });
    }
    getActivitiesByProjectId(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const projectId = parseInt(req.params.projectId);
                if (isNaN(projectId))
                    return res.status(400).json({ error: "El id de proyecto debe ser un número o id inválido" });
                const activities = yield this.app.getActivitiesByProjectId(projectId);
                if (!activities)
                    return res.status(404).json({ error: "Actividades no encontradas por ID de proyecto" });
                return res.status(200).json(activities);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el servidor" });
            }
        });
    }
    getActivitiesByPriorityId(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const priorityId = parseInt(req.params.priorityId);
                if (isNaN(priorityId))
                    return res.status(400).json({ error: "El id de prioridad debe ser un número o id inválido" });
                const activities = yield this.app.getActivitiesByPriorityId(priorityId);
                if (!activities)
                    return res.status(404).json({ error: "Actividades no encontradas por ID de prioridad" });
                return res.status(200).json(activities);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el servidor" });
            }
        });
    }
    getActivitiesByStageId(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const stageId = parseInt(req.params.stageId);
                if (isNaN(stageId))
                    return res.status(400).json({ error: "El id de etapa debe ser un número o id inválido" });
                const activities = yield this.app.getActivitiesByStageId(stageId);
                if (!activities)
                    return res.status(404).json({ error: "Actividades no encontradas por ID de etapa" });
                return res.status(200).json(activities);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el servidor" });
            }
        });
    }
}
exports.ActivityController = ActivityController;
//# sourceMappingURL=ActivityController.js.map