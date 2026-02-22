import { Priority } from './Priority';

export interface PriorityPort {
    createPriority(priority: Omit<Priority, 'id'>): Promise<number>;
    getPriorityById(id: number): Promise<Priority | null>;
    getPriorityByName(name: string): Promise<Priority | null>;
    updatePriority(id: number, priority: Partial<Priority>): Promise<boolean>;
    deletePriority(id: number): Promise<boolean>;
    getAllPriorities(): Promise<Priority[]>;
}