import { Repository } from "typeorm";
import { Activity as ActivityDomain } from "../../domain/Activity";
import { Activity as ActivityEntity } from "../entities/Activity";
import { ActivityPort } from "../../domain/ActivityPort";
import { AppDataSource } from "../config/data-base";

export class ActivityAdapter implements ActivityPort {
    private readonly activityRepository: Repository<ActivityEntity>;

    constructor() {
        this.activityRepository = AppDataSource.getRepository(ActivityEntity);
    }

    private toDomain(activity: ActivityEntity): ActivityDomain {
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

    private toEntity(activity: Omit<ActivityDomain, "id">): ActivityEntity {
        const activityEntity = new ActivityEntity();
        activityEntity.project_id = activity.projectId;
        activityEntity.priority_id = activity.priorityId;
        activityEntity.stage_id = activity.stageId;
        activityEntity.name = activity.name;
        activityEntity.description = activity.description;
        activityEntity.cancelled = activity.cancelled;
        return activityEntity;
    }

    async createActivity(activity: Omit<ActivityDomain, "id">): Promise<number> {
        try {
            const newActivity = this.toEntity(activity);
            const savedActivity = await this.activityRepository.save(newActivity);
            return savedActivity.id;
        } catch (error) {
            console.log("Error creando la actividad:", error);
            throw new Error("Error creando la actividad");
        }
    }

    async getActivityById(id: number): Promise<ActivityDomain | null> {
        try {
            const activity = await this.activityRepository.findOne({where: {id: id}});
            return activity ? this.toDomain(activity) : null;
        } catch (error) {
            console.log("Error buscando la actividad por el ID:", error);
            throw new Error("Error buscando la actividad por el ID");
        }
    }

    async getActivityByName(name: string): Promise<ActivityDomain | null> {
        try {
            const activity = await this.activityRepository.findOne({where: {name: name}});
            return activity ? this.toDomain(activity) : null;
        } catch (error) {
            console.log("Error buscando la actividad por el nombre:", error);
            throw new Error("Error buscando la actividad por el nombre");
        }
    }

    async updateActivity(id: number, activity: Partial<ActivityDomain>): Promise<boolean> {
        try {
            const existingActivity = await this.activityRepository.findOne({where: {id: id}});
            if (!existingActivity) {
                throw new Error("Actividad no encontrada");
            }
            //Actualizamos los atributos enviados.
            Object.assign(existingActivity, {
                project_id: activity.projectId ?? existingActivity.project_id,
                priority_id: activity.priorityId ?? existingActivity.priority_id,
                stage_id: activity.stageId ?? existingActivity.stage_id,
                name: activity.name ?? existingActivity.name,
                description: activity.description ?? existingActivity.description,
                cancelled: activity.cancelled ?? existingActivity.cancelled,
            });
            await this.activityRepository.save(existingActivity);
            return true;
        } catch (error) {
            console.log("Error actualizando la actividad:", error);
            throw new Error("Error actualizando la actividad");
        }
    }

    async deleteActivity(id: number): Promise<boolean> {
        try {
            const existingActivity = await this.activityRepository.findOne({where: {id: id}});
            if(!existingActivity){
                throw new Error("Actividad no encontrada.");
            }
            Object.assign(existingActivity, {
                cancelled: 1
            });
            await this.activityRepository.save(existingActivity);
            return true;
        } catch (error) {
            console.log("Error eliminando la actividad:", error);
            throw new Error("Error eliminando la actividad");
        }
    }

    async getAllActivities(): Promise<ActivityDomain[]> {
        try {
            const activities = await this.activityRepository.find();
            return activities.map(this.toDomain);
        } catch (error) {
            console.log("Error obteniendo todas las actividades:", error);
            throw new Error("Error obteniendo todas las actividades");
        }
    }

    async getActivitiesByProjectId(projectId: number): Promise<ActivityDomain[]> {
        try {
            const activities = await this.activityRepository.find({where: {project_id: projectId}});
            return activities.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando actividades por el ID del proyecto:", error);
            throw new Error("Error buscando actividades por el ID del proyecto");
        }
    }

    async getActivitiesByPriorityId(priorityId: number): Promise<ActivityDomain[]> {
        try {
            const activities = await this.activityRepository.find({where: {priority_id: priorityId}});
            return activities.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando actividades por el ID de prioridad:", error);
            throw new Error("Error buscando actividades por el ID de prioridad");
        }
    }

    async getActivitiesByStageId(stageId: number): Promise<ActivityDomain[]> {
        try {
            const activities = await this.activityRepository.find({where: {stage_id: stageId}});
            return activities.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando actividades por el ID de etapa:", error);
            throw new Error("Error buscando actividades por el ID de etapa");
        }
    }
}