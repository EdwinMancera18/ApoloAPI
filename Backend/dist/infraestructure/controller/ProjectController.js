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
exports.ProjectController = void 0;
class ProjectController {
    constructor(app) {
        this.app = app;
    }
    createProject(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { manager_id, name } = req.body;
            try {
                const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
                if (!nameRegex.test(name.trim())) {
                    return res.status(400).json({ message: "El nombre no es válido" });
                }
                const project = { manager_id, name };
                const projectId = yield this.app.createProject(project);
                return res.status(201).json({ message: "Proyecto registrado correctamente", projectId });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error en el servidor",
                        details: error.message
                    });
                }
                return res.status(400).json({ error: error.message });
            }
        });
    }
    getProjectById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const project = yield this.app.getProjectById(id);
                if (!project)
                    return res.status(404).json({ error: "Proyecto no encontrado" });
                return res.status(200).json(project);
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
    getProjectByName(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { name } = req.params;
                if (!/^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/.test(name.trim())) {
                    return res.status(400).json({ error: "El nombre no es válido" });
                }
                const project = yield this.app.getProjectByName(name);
                if (!project)
                    return res.status(404).json({ error: "Proyecto no encontrado" });
                return res.status(200).json(project);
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
    getAllProjects(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const projects = yield this.app.getAllProjects();
                return res.status(200).json(projects);
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al obtener los proyectos"
                });
            }
        });
    }
    getProjectsByManagerId(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const managerId = parseInt(req.params.managerId);
                if (isNaN(managerId))
                    return res.status(400).json({ error: "El id del manager debe ser un número o id inválido" });
                const projects = yield this.app.getProjectsByManagerId(managerId);
                return res.status(200).json(projects);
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
    updateProject(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "ID inválido" });
                let { manager_id, name } = req.body;
                //Validaciones antes de actualizar
                const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/;
                if (name && !nameRegex.test(name.trim()))
                    return res.status(400).json({ message: "El nombre no es válido" });
                manager_id = parseInt(req.params.manager_id);
                if (isNaN(manager_id))
                    return res.status(400).json({ error: "El ID del manager debe ser un número o id inválido" });
                const updated = yield this.app.updateProject(id, {
                    name,
                    manager_id
                });
                if (!updated)
                    return res
                        .status(404)
                        .json({ error: "Proyecto no encontrado o sin cambios" });
                return res.status(200).json({ message: "Proyecto actualizado con éxito" });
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
    deleteProject(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const deleted = yield this.app.deleteProject(id);
                if (!deleted)
                    return res.status(404).json({ error: "Proyecto no encontrado" });
                return res.status(200).json({ message: "Proyecto eliminado con éxito" });
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al dar de baja el proyecto"
                });
            }
        });
    }
}
exports.ProjectController = ProjectController;
//# sourceMappingURL=ProjectController.js.map