import { Stage } from "../domain/Stage";
import {StagePort} from "../domain/StagePort";

export class StageApplicationService {
    private readonly port: StagePort;

    constructor(port: StagePort) {
        this.port = port;
    }

    async createStage(stage: Omit<Stage, 'id'>): Promise<number> {
        // Validación para saber si la etapa existe
        const existingStage = await this.port.getStageByName(stage.name);
        if (!existingStage) {
            return await this.port.createStage(stage);
        }
        throw new Error(`La etapa con nombre '${stage.name}' ya existe.`);
    }

    async getStageById(id: number): Promise<Stage | null> {
        return await this.port.getStageById(id);
    }

    async getStageByName(name: string): Promise<Stage | null> {
        return await this.port.getStageByName(name);
    }

    async getAllStages(): Promise<Stage[]> {
        return await this.port.getAllStages();
    }

    async updateStage(id: number, stage: Partial<Stage>): Promise<boolean> {
        // Validación para saber si la etapa existe
        const existingStage = await this.port.getStageById(id);
        if (!existingStage) {
            throw new Error(`La etapa con ID '${id}' no fue encontrada.`);
        }
        // Impedir el cambio, garantizar un nombre único si se actualiza.
        if (stage.name && stage.name !== existingStage.name) {
            const conflictStage = await this.port.getStageByName(stage.name);
            if (conflictStage) {
                throw new Error(`La etapa con nombre '${stage.name}' ya existe.`);
            }
        }
        return await this.port.updateStage(id, stage);
    }

    async deleteStage(id: number): Promise<boolean> {
        const existingStage = await this.port.getStageById(id);
        if (!existingStage) {
            throw new Error(`La etapa con ID '${id}' no fue encontrada.`);
        }
        return await this.port.deleteStage(id);
    }
}