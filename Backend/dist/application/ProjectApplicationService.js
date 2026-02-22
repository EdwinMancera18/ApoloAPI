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
exports.ProjectApplicationService = void 0;
class ProjectApplicationService {
    constructor(port, userPort) {
        this.port = port;
        this.userPort = userPort;
    }
    createProject(project) {
        return __awaiter(this, void 0, void 0, function* () {
            //Validación para saber si el usurio y el proyecto existen
            const existingUser = yield this.userPort.getUserById(project.manager_id);
            if (!existingUser) {
                throw new Error(`Manager con ID ${project.manager_id} no encontrado`);
            }
            const existingProject = yield this.port.getProjectByName(project.name);
            if (existingProject) {
                throw new Error("El proyecto con ese nombre ya existe");
            }
            return yield this.port.createProject(project);
        });
    }
    getProjectById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getProjectById(id);
        });
    }
    getProjectByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getProjectByName(name);
        });
    }
    getAllProjects() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getAllProjects();
        });
    }
    getProjectsByManagerId(managerId) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingUser = yield this.userPort.getUserById(managerId);
            if (!existingUser) {
                throw new Error(`Manager con ID ${managerId} no encontrado`);
            }
            return yield this.port.getProjectsByManagerId(managerId);
        });
    }
    getActivitiesByProjectId(projectId) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingProject = yield this.port.getProjectById(projectId);
            if (!existingProject) {
                throw new Error(`Proyecto con ID ${projectId} no encontrado`);
            }
            return yield this.port.getActivitiesByProjectId(projectId);
        });
    }
    updateProject(id, project) {
        return __awaiter(this, void 0, void 0, function* () {
            //Validación para saber si el proyecto existe
            const existingProject = yield this.port.getProjectById(id);
            if (!existingProject) {
                throw new Error("Proyecto no encontrado");
            }
            if (project.name) {
                const nameTaken = yield this.port.getProjectByName(project.name);
                if (nameTaken && nameTaken.id !== id) {
                    throw new Error("El nombre del proyecto ya existe");
                }
            }
            return yield this.port.updateProject(id, project);
        });
    }
    deleteProject(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingProject = yield this.port.getProjectById(id);
            if (!existingProject) {
                throw new Error("Proyecto no encontrado");
            }
            return yield this.port.deleteProject(id);
        });
    }
}
exports.ProjectApplicationService = ProjectApplicationService;
//# sourceMappingURL=ProjectApplicationService.js.map