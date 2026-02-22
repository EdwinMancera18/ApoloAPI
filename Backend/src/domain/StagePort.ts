import { Stage } from './Stage';

export interface StagePort {
    createStage(stage: Omit<Stage, 'id'>): Promise<number>;
    getStageById(id: number): Promise<Stage | null>;
    getStageByName(name: string): Promise<Stage | null>;
    updateStage(id: number, stage: Partial<Stage>): Promise<boolean>;
    deleteStage(id: number): Promise<boolean>;
    getAllStages(): Promise<Stage[]>;
}