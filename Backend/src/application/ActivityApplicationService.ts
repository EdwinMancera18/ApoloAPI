import { Activity } from '../domain/Activity';
import { ActivityPort } from '../domain/ActivityPort';
import { ProjectPort } from '../domain/ProjectPort';
import { PriorityPort } from '../domain/PriorityPort';
import { StagePort } from '../domain/StagePort';

export class ActivityApplicationService {
    private readonly port: ActivityPort;
    private readonly projectPort: ProjectPort;
    private readonly priorityPort: PriorityPort;
    private readonly stagePort: StagePort;

    constructor(port: ActivityPort, projectPort: ProjectPort, priorityPort: PriorityPort, stagePort: StagePort) {
        this.port = port;
        this.projectPort = projectPort;
        this.priorityPort = priorityPort;
        this.stagePort = stagePort;
    }

    async createActivity(activity: Omit<Activity, 'id'>): Promise<number> {
        // Validación para saber si el proyecto, prioridad y etapa existen
        const existingProject = await this.projectPort.getProjectById(activity.projectId);
        if (!existingProject) {
            throw new Error(`Proyecto con ID ${activity.projectId} no encontrado`);
        }

        const existingPriority = await this.priorityPort.getPriorityById(activity.priorityId);
        if (!existingPriority) {
            throw new Error(`Prioridad con ID ${activity.priorityId} no encontrada`);
        }

        const existingStage = await this.stagePort.getStageById(activity.stageId);
        if (!existingStage) {
            throw new Error(`Etapa con ID ${activity.stageId} no encontrada`);
        }

        // Validación para saber si el nombre de la actividad ya existe
        const existingActivity = await this.port.getActivityByName(activity.name);
        if (existingActivity) {
            throw new Error("Ya existe una actividad con ese nombre");
        }

        return await this.port.createActivity(activity);
    }

    async getActivityById(id: number): Promise<Activity | null> {
        return await this.port.getActivityById(id);
    }

    async getActivityByName(name: string): Promise<Activity | null> {
        return await this.port.getActivityByName(name);
    }

    async updateActivity(id: number, activity: Partial<Activity>): Promise<boolean> {
        // Validación para saber si la actividad existe
        const existingActivity = await this.port.getActivityById(id);
        if (!existingActivity) {
            throw new Error("Actividad no encontrada");
        }
        
        if (activity.name) {
            const nameTaken = await this.port.getActivityByName(activity.name);
            if (nameTaken && nameTaken.id !== id) {
                throw new Error("El nombre de la actividad ya existe");
            }
        }
        
        return await this.port.updateActivity(id, activity);
    }

    async deleteActivity(id: number): Promise<boolean> {
        const existingActivity = await this.port.getActivityById(id);
        if(!existingActivity){
            throw new Error("Actividad no encontrada");
        }
        return await this.port.deleteActivity(id);
    }

    async getAllActivities(): Promise<Activity[]> {
        return await this.port.getAllActivities();
    }

    async getActivitiesByProjectId(projectId: number): Promise<Activity[]> {
        const existingProject = await this.projectPort.getProjectById(projectId);
        if (!existingProject) {
            throw new Error(`Proyecto con ID ${projectId} no encontrado`);
        }
        return await this.port.getActivitiesByProjectId(projectId);
    }
    
    async getActivitiesByPriorityId(priorityId: number): Promise<Activity[]> {
        const existingPriority = await this.priorityPort.getPriorityById(priorityId);
        if (!existingPriority) {
            throw new Error(`Prioridad con ID ${priorityId} no encontrada`);
        }
        return await this.port.getActivitiesByPriorityId(priorityId);
    }

    async getActivitiesByStageId(stageId: number): Promise<Activity[]> {
        const existingStage = await this.stagePort.getStageById(stageId);
        if (!existingStage) {
            throw new Error(`Etapa con ID ${stageId} no encontrada`);
        }
        return await this.port.getActivitiesByStageId(stageId);
    }
}