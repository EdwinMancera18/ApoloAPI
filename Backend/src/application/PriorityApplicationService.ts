import { Priority } from '../domain/Priority';
import { PriorityPort } from '../domain/PriorityPort';

export class PriorityApplicationService {
    private readonly port: PriorityPort;

    constructor(port: PriorityPort) {
        this.port = port;
    }

    async createPriority(priority: Omit<Priority, 'id'>): Promise<number> {
        // Validación para saber si la prioridad existe
        const existingPriority = await this.port.getPriorityByName(priority.name);
        if (!existingPriority) {
            return await this.port.createPriority(priority);
        }
        throw new Error(`La prioridad con nombre '${priority.name}' ya existe.`);
    }

    async getPriorityById(id: number): Promise<Priority | null> {
        return await this.port.getPriorityById(id);
    }

    async getPriorityByName(name: string): Promise<Priority | null> {
        return await this.port.getPriorityByName(name);
    }

    async getAllPriorities(): Promise<Priority[]> {
        return await this.port.getAllPriorities();
    }

    async updatePriority(id: number, priority: Partial<Priority>): Promise<boolean> {
        //Validación para saber si la prioridad existe
        const existingPriority = await this.port.getPriorityById(id);
        if (!existingPriority) {
            throw new Error(`La prioridad con ID '${id}' no fue encontrada.`);
        }
        // Impedir el cambio, garantizar un nombre único si se actualiza.
        if (priority.name && priority.name !== existingPriority.name) {
            const conflictPriority = await this.port.getPriorityByName(priority.name);
            if (conflictPriority) {
                throw new Error(`La prioridad con nombre '${priority.name}' ya existe.`);
            }
        }
        return await this.port.updatePriority(id, priority);
    }

    async deletePriority(id: number): Promise<boolean> {
        const existingPriority = await this.port.getPriorityById(id);
        if (!existingPriority) {
            throw new Error(`La prioridad con ID '${id}' no fue encontrada.`);
        }
        return await this.port.deletePriority(id);
    }
}