import { Project } from "../domain/Project";
import { Activity } from "../domain/Activity";
import { ProjectPort } from "../domain/ProjectPort";
import { UserPort } from "../domain/UserPort";

export class ProjectApplicationService{
    private readonly port: ProjectPort;
    private readonly userPort: UserPort;

    constructor(port: ProjectPort, userPort: UserPort){
        this.port = port;
        this.userPort = userPort;
    }

    async createProject(project: Omit<Project, "id">): Promise<number>{
        //Validación para saber si el usurio y el proyecto existen
        const existingUser = await this.userPort.getUserById(project.manager_id);
        if(!existingUser){
            throw new Error(`Manager con ID ${project.manager_id} no encontrado`);
        }

        const existingProject = await this.port.getProjectByName(project.name);
        if(existingProject){
            throw new Error("El proyecto con ese nombre ya existe");
        }
        return await this.port.createProject(project);
    }

    async getProjectById(id: number): Promise<Project | null> {
        return await this.port.getProjectById(id);
    }

    async getProjectByName(name: string): Promise<Project | null> {
        return await this.port.getProjectByName(name);
    }

    async getAllProjects(): Promise<Project[]>{
        return await this.port.getAllProjects();
    }

    async getProjectsByManagerId(managerId: number): Promise<Project[]>{
        const existingUser = await this.userPort.getUserById(managerId);
        if(!existingUser){
            throw new Error(`Manager con ID ${managerId} no encontrado`);
        }
        return await this.port.getProjectsByManagerId(managerId);
    }

    async getActivitiesByProjectId(projectId: number): Promise<Activity[]>{
        const existingProject = await this.port.getProjectById(projectId);
        if(!existingProject){
            throw new Error(`Proyecto con ID ${projectId} no encontrado`);
        }
        return await this.port.getActivitiesByProjectId(projectId);
    }

    async updateProject(id: number, project: Partial<Project>): Promise<boolean>{
        //Validación para saber si el proyecto existe
        const existingProject = await this.port.getProjectById(id);
        if(!existingProject){
            throw new Error("Proyecto no encontrado");
        }
        if(project.name){
            const nameTaken = await this.port.getProjectByName(project.name);
            if(nameTaken && nameTaken.id !== id){
                throw new Error("El nombre del proyecto ya existe");
            }
        }
        return await this.port.updateProject(id, project);
    }

    async deleteProject(id: number): Promise<boolean> {
        const existingProject = await this.port.getProjectById(id);
        if(!existingProject){
            throw new Error("Proyecto no encontrado");
        }
        return await this.port.deleteProject(id);
    }
}