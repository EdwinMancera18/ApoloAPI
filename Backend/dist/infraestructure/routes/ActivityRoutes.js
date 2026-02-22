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
const express_1 = require("express");
const ActivityController_1 = require("../controller/ActivityController");
const ActivityApplicationService_1 = require("../../application/ActivityApplicationService");
const ActivityAdapter_1 = require("../adapter/ActivityAdapter");
const ProjectAdapter_1 = require("../adapter/ProjectAdapter");
const PriorityAdapter_1 = require("../adapter/PriorityAdapter");
const StageAdapter_1 = require("../adapter/StageAdapter");
const authMiddleware_1 = require("../web/authMiddleware");
const router = (0, express_1.Router)();
//Inicialización de las capas
const activityAdapter = new ActivityAdapter_1.ActivityAdapter();
const projectAdapter = new ProjectAdapter_1.ProjectAdapter();
const priorityAdapter = new PriorityAdapter_1.PriorityAdapter();
const stageAdapter = new StageAdapter_1.StageAdapter();
const activityAppService = new ActivityApplicationService_1.ActivityApplicationService(activityAdapter, projectAdapter, priorityAdapter, stageAdapter);
const activityController = new ActivityController_1.ActivityController(activityAppService);
//Definir las rutas con manejo de errores
router.post("/activities", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.createActivity(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error en la creación de la actividad", error });
    }
}));
router.get("/activities", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getAllActivities(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las actividades", error });
    }
}));
router.get("/activities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getActivityById(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la actividad", error });
    }
}));
router.get("/activity-name/:name", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getActivityByName(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la actividad por nombre", error });
    }
}));
router.get("/activities-project/:projectId", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getActivitiesByProjectId(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las actividades del proyecto", error });
    }
}));
router.get("/activities-priority/:priorityId", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getActivitiesByPriorityId(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las actividades por prioridad", error });
    }
}));
router.get("/activities-stage/:stageId", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.getActivitiesByStageId(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las actividades por etapa", error });
    }
}));
router.delete("/activities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.deleteActivity(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error eliminando actividad", error });
    }
}));
router.put("/activities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield activityController.updateActivity(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error actualizando actividad", error });
    }
}));
exports.default = router;
//# sourceMappingURL=ActivityRoutes.js.map