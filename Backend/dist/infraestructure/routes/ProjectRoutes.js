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
const ProjectController_1 = require("../controller/ProjectController");
const ProjectApplicationService_1 = require("../../application/ProjectApplicationService");
const ProjectAdapter_1 = require("../adapter/ProjectAdapter");
const UserAdapter_1 = require("../adapter/UserAdapter");
const authMiddleware_1 = require("../web/authMiddleware");
const router = (0, express_1.Router)();
//Inicialización de las capas 
const projectAdapter = new ProjectAdapter_1.ProjectAdapter();
const userAdapter = new UserAdapter_1.UserAdapter();
const projectAppService = new ProjectApplicationService_1.ProjectApplicationService(projectAdapter, userAdapter);
const projectController = new ProjectController_1.ProjectController(projectAppService);
//Definir las rutas con manejo de errores
router.post("/projects", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.createProject(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error en la creación del proyecto", error });
    }
}));
router.get("/projects", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.getAllProjects(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener los proyectos", error });
    }
}));
router.get("/projects/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.getProjectById(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener el proyecto", error });
    }
}));
router.get("/project-name/:name", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.getProjectByName(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener el proyecto por nombre", error });
    }
}));
router.get("/projects-manager/:managerId", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.getProjectsByManagerId(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener los proyectos por ID del manager", error });
    }
}));
router.get("/project-activities/:projectId", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.getActivitiesByProjectId(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las actividades del proyecto", error });
    }
}));
router.delete("/projects/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.deleteProject(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error eliminando proyecto", error });
    }
}));
router.put("/projects/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield projectController.updateProject(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error actualizando proyecto", error });
    }
}));
exports.default = router;
//# sourceMappingURL=ProjectRoutes.js.map