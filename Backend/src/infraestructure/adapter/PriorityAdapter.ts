import { Repository } from "typeorm";
import { Priority as PriorityDomain } from "../../domain/Priority";
import { Priority as PriorityEntity } from "../entities/Priority";
import { PriorityPort } from "../../domain/PriorityPort";
import { AppDataSource } from "../config/data-base";

export class PriorityAdapter implements PriorityPort {
    private readonly priorityRepository: Repository<PriorityEntity>;

    constructor(){
        this.priorityRepository = AppDataSource.getRepository(PriorityEntity);
    }

    private toDomain(priority: PriorityEntity): PriorityDomain {
        return {
            id: priority.id,
            index: priority.index,
            name: priority.name,
        };
    }

    private toEntity(priority: Omit<PriorityDomain, "id">): PriorityEntity {
        const priorityEntity = new PriorityEntity();
        priorityEntity.name = priority.name;
        priorityEntity.index = priority.index;
        return priorityEntity;
    }

    async createPriority(priority: Omit<PriorityDomain, 'id'>): Promise<number> {
        try {
            const newPriority = this.toEntity(priority);
            const savedPriority = await this.priorityRepository.save(newPriority);
            return savedPriority.id;
        } catch (error) {
            console.log("Error creando la prioridad:", error);
            throw new Error("Error creando la prioridad");
        }
    }

    async getPriorityById(id: number): Promise<PriorityDomain | null> {
        try {
            const priority = await this.priorityRepository.findOne({where: {id: id}});
            return priority ? this.toDomain(priority) : null;
        } catch (error) {
            console.log("Error buscando la prioridad por el ID:", error);
            throw new Error("Error buscando la prioridad por el ID");
        }
    }

    async getPriorityByName(name: string): Promise<PriorityDomain | null> {
        try {
            const priority = await this.priorityRepository.findOne({where: {name: name}});
            return priority ? this.toDomain(priority) : null;
        } catch (error) {
            console.log("Error buscando la prioridad por el nombre:", error);
            throw new Error("Error buscando la prioridad por el nombre");
        }
    }

    async getAllPriorities(): Promise<PriorityDomain[]> {
        try {
            const priorities = await this.priorityRepository.find();
            return priorities.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando todos los usuarios:", error);
            throw new Error("Error buscando todos los usuarios");
        }
    }

    async updatePriority(id: number, priority: Partial<PriorityDomain>): Promise<boolean> {
        try {
            const existingPriority = await this.priorityRepository.findOne({where: {id: id}});
            if(!existingPriority){
                throw new Error("Prioridad no encontrada.");
            }
            //Actualizamos los atributos enviados.
            Object.assign(existingPriority, {
                name: priority.name ?? existingPriority.name,
                index: priority.index ?? existingPriority.index,
            });
            await this.priorityRepository.save(existingPriority);
            return true;
        } catch (error) {
            console.log("Error actualizando la prioridad:", error);
            throw new Error("Error actualizando la prioridad");
        }
    }
        
    async deletePriority(id: number): Promise<boolean> {
        try {
            const existingPriority = await this.priorityRepository.findOne({where: {id: id}});
            if(!existingPriority){
                throw new Error("Prioridad no encontrada.");
            }
            Object.assign(existingPriority, {
                
            });
            await this.priorityRepository.save(existingPriority);
            return true;
        } catch (error) {
            console.log("Error eliminando la prioridad:", error);
            throw new Error("Error eliminando la prioridad");
        }
    }
}