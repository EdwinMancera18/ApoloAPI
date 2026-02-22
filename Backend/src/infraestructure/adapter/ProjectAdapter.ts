import { Repository } from "typeorm";
import { Project as ProjectDomain } from "../../domain/Project";
import { Project as ProjectEntity } from "../entities/Project";
import { ProjectPort } from "../../domain/ProjectPort";
import { Activity as ActivityDomain } from "../../domain/Activity";
import { Activity as ActivityEntity } from "../entities/Activity";
import { ActivityPort } from "../../domain/ActivityPort";
import { AppDataSource } from "../config/data-base";


export class ProjectAdapter implements ProjectPort {
    private projectRepository: Repository<ProjectEntity>;
    private activityRepository: Repository<ActivityEntity>;

    constructor(){
        this.projectRepository = AppDataSource.getRepository(ProjectEntity);
        this.activityRepository = AppDataSource.getRepository(ActivityEntity);
    }

    private toDomain(project: ProjectEntity): ProjectDomain {
        return {
            id: project.id,
            manager_id: project.manager_id,
            name: project.name
        };
    }

    private toEntity(project: Omit<ProjectDomain, "id">): ProjectEntity{
        const projectEntity = new ProjectEntity();
        projectEntity.manager_id = project.manager_id;
        projectEntity.name = project.name;
        return projectEntity;
    }

    private toDomainActivity(activity: ActivityEntity): ActivityDomain {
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

    private toEntityActivity(activity: Omit<ActivityDomain, "id">): ActivityEntity {
        const activityEntity = new ActivityEntity();
        activityEntity.project_id = activity.projectId;
        activityEntity.priority_id = activity.priorityId;
        activityEntity.stage_id = activity.stageId;
        activityEntity.name = activity.name;
        activityEntity.description = activity.description;
        activityEntity.cancelled = activity.cancelled;
        return activityEntity;
    }

    async createProject(project: Omit<ProjectDomain, "id">): Promise<number> {
        try {
            const newProject = this.toEntity(project);
            const savedProject = await this.projectRepository.save(newProject);
            return savedProject.id;
        } catch (error) {
            console.log("Error creando el proyecto:", error);
            throw new Error("Error creando el proyecto");
        }
        
    }
    
    async getProjectById(id: number): Promise<ProjectDomain | null> {
        try {
            const project = await this.projectRepository.findOne({where: {id: id}});
            return project ? this.toDomain(project) : null;
        } catch (error) {
            console.log("Error buscando el proyecto por el ID:", error);
            throw new Error("Error buscando el proyecto por el ID");
        }
    }

    async getProjectByName(name: string): Promise<ProjectDomain | null> {
        try {
            const project = await this.projectRepository.findOne({where: {name: name}});
            return project ? this.toDomain(project) : null;
        } catch (error) {
            console.log("Error buscando el proyecto por el nombre:", error);
            throw new Error("Error buscando el proyecto por el nombre");
        }
    }

    async getProjectsByManagerId(managerId: number): Promise<ProjectDomain[]> {
        try {
            const projects = await this.projectRepository.find({where: {manager_id: managerId}});
            return projects.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando proyectos por el ID del manager:", error);
            throw new Error("Error buscando proyectos por el ID del manager");
        }
    }

    async getActivitiesByProjectId(projectId: number): Promise<ActivityDomain[]> {
        try {
            const activities = await this.activityRepository.find({where: {project_id: projectId}});
            return activities.map(this.toDomainActivity);
        } catch (error) {
            console.log("Error buscando actividades por el ID del proyecto:", error);
            throw new Error("Error buscando actividades por el ID del proyecto");
        }
    }

    async updateProject(id: number, project: Partial<ProjectDomain>): Promise<boolean> {
        try {
            const existingProject = await this.projectRepository.findOne({where: {id: id}});
            if(!existingProject){
                throw new Error("Proyecto no encontrado.");
            }
            //Actualizamos los atributos enviados.
            Object.assign(existingProject, {
                name: project.name ?? existingProject.name,
                maneger_id: project.manager_id ?? existingProject.manager_id
            });
            await this.projectRepository.save(existingProject);
            return true;
        } catch (error) {
            console.log("Error actualizando el proyecto:", error);
            throw new Error("Error actualizando el proyecto");
        }
    }
    
    async deleteProject(id: number): Promise<boolean> {
        try {
            const existingProject = await this.projectRepository.findOne({where: {id: id}});
            if(!existingProject){
                throw new Error("Proyecto no encontrado.");
            }
            Object.assign(existingProject, {
                
            });
            await this.projectRepository.save(existingProject);
            return true;
        } catch (error) {
            console.log("Error eliminando el proyecto:", error);
            throw new Error("Error eliminando el proyecto");
        }
    }
    
    async getAllProjects(): Promise<ProjectDomain[]> {
        try {
            const projects = await this.projectRepository.find();
            return projects.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando todos los proyectos:", error);
            throw new Error("Error buscando todos los proyectos");
        }
    }

}