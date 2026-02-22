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
exports.ProjectAdapter = void 0;
const Project_1 = require("../entities/Project");
const Activity_1 = require("../entities/Activity");
const data_base_1 = require("../config/data-base");
class ProjectAdapter {
    constructor() {
        this.projectRepository = data_base_1.AppDataSource.getRepository(Project_1.Project);
        this.activityRepository = data_base_1.AppDataSource.getRepository(Activity_1.Activity);
    }
    toDomain(project) {
        return {
            id: project.id,
            manager_id: project.manager_id,
            name: project.name
        };
    }
    toEntity(project) {
        const projectEntity = new Project_1.Project();
        projectEntity.manager_id = project.manager_id;
        projectEntity.name = project.name;
        return projectEntity;
    }
    toDomainActivity(activity) {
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
    toEntityActivity(activity) {
        const activityEntity = new Activity_1.Activity();
        activityEntity.project_id = activity.projectId;
        activityEntity.priority_id = activity.priorityId;
        activityEntity.stage_id = activity.stageId;
        activityEntity.name = activity.name;
        activityEntity.description = activity.description;
        activityEntity.cancelled = activity.cancelled;
        return activityEntity;
    }
    createProject(project) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const newProject = this.toEntity(project);
                const savedProject = yield this.projectRepository.save(newProject);
                return savedProject.id;
            }
            catch (error) {
                console.log("Error creando el proyecto:", error);
                throw new Error("Error creando el proyecto");
            }
        });
    }
    getProjectById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const project = yield this.projectRepository.findOne({ where: { id: id } });
                return project ? this.toDomain(project) : null;
            }
            catch (error) {
                console.log("Error buscando el proyecto por el ID:", error);
                throw new Error("Error buscando el proyecto por el ID");
            }
        });
    }
    getProjectByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const project = yield this.projectRepository.findOne({ where: { name: name } });
                return project ? this.toDomain(project) : null;
            }
            catch (error) {
                console.log("Error buscando el proyecto por el nombre:", error);
                throw new Error("Error buscando el proyecto por el nombre");
            }
        });
    }
    getProjectsByManagerId(managerId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const projects = yield this.projectRepository.find({ where: { manager_id: managerId } });
                return projects.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando proyectos por el ID del manager:", error);
                throw new Error("Error buscando proyectos por el ID del manager");
            }
        });
    }
    getActivitiesByProjectId(projectId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const activities = yield this.activityRepository.find({ where: { project_id: projectId } });
                return activities.map(this.toDomainActivity);
            }
            catch (error) {
                console.log("Error buscando actividades por el ID del proyecto:", error);
                throw new Error("Error buscando actividades por el ID del proyecto");
            }
        });
    }
    updateProject(id, project) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            try {
                const existingProject = yield this.projectRepository.findOne({ where: { id: id } });
                if (!existingProject) {
                    throw new Error("Proyecto no encontrado.");
                }
                //Actualizamos los atributos enviados.
                Object.assign(existingProject, {
                    name: (_a = project.name) !== null && _a !== void 0 ? _a : existingProject.name,
                    maneger_id: (_b = project.manager_id) !== null && _b !== void 0 ? _b : existingProject.manager_id
                });
                yield this.projectRepository.save(existingProject);
                return true;
            }
            catch (error) {
                console.log("Error actualizando el proyecto:", error);
                throw new Error("Error actualizando el proyecto");
            }
        });
    }
    deleteProject(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const existingProject = yield this.projectRepository.findOne({ where: { id: id } });
                if (!existingProject) {
                    throw new Error("Proyecto no encontrado.");
                }
                Object.assign(existingProject, {});
                yield this.projectRepository.save(existingProject);
                return true;
            }
            catch (error) {
                console.log("Error eliminando el proyecto:", error);
                throw new Error("Error eliminando el proyecto");
            }
        });
    }
    getAllProjects() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const projects = yield this.projectRepository.find();
                return projects.map(this.toDomain);
            }
            catch (error) {
                console.log("Error buscando todos los proyectos:", error);
                throw new Error("Error buscando todos los proyectos");
            }
        });
    }
}
exports.ProjectAdapter = ProjectAdapter;
//# sourceMappingURL=ProjectAdapter.js.map