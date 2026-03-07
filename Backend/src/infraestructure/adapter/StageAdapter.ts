import { Repository } from "typeorm";
import { Stage as StageDomain } from "../../domain/Stage";
import { Stage as StageEntity } from "../entities/Stage";
import { StagePort } from "../../domain/StagePort";
import { AppDataSource } from "../config/data-base";

export class StageAdapter implements StagePort {
    private readonly stageRepository: Repository<StageEntity>;

    constructor() {
        this.stageRepository = AppDataSource.getRepository(StageEntity);
    }

    private toDomain(stage: StageEntity): StageDomain {
        return {
            id: stage.id,
            index: stage.index,
            name: stage.name,
        };
    }

    private toEntity(stage: Omit<StageDomain, "id">): StageEntity {
        const stageEntity = new StageEntity();
        stageEntity.name = stage.name;
        stageEntity.index = stage.index;
        return stageEntity;
    }

    async createStage(stage: Omit<StageDomain, 'id'>): Promise<number> {
        try {
            const newStage = this.toEntity(stage);
            const savedStage = await this.stageRepository.save(newStage);
            return savedStage.id;
        } catch (error) {
            console.log("Error creando la etapa:", error);
            throw new Error("Error creando la etapa");
        }
    }

    async getStageById(id: number): Promise<StageDomain | null> {
        try {
            const stage = await this.stageRepository.findOne({where: {id: id}});
            return stage ? this.toDomain(stage) : null;
        } catch (error) {
            console.log("Error buscando la etapa por el ID:", error);
            throw new Error("Error buscando la etapa por el ID");
        }
    }

    async getStageByName(name: string): Promise<StageDomain | null> {
        try {
            const stage = await this.stageRepository.findOne({where: {name: name}});
            return stage ? this.toDomain(stage) : null;
        } catch (error) {
            console.log("Error buscando la etapa por el nombre:", error);
            throw new Error("Error buscando la etapa por el nombre");
        }
    }

    async getAllStages(): Promise<StageDomain[]> {
        try {
            const stages = await this.stageRepository.find();
            return stages.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando todos los usuarios:", error);
            throw new Error("Error buscando todos los usuarios");
        }
    }

    async updateStage(id: number, stage: Partial<StageDomain>): Promise<boolean> {
        try {
            const existingStage = await this.stageRepository.findOne({where: {id: id}});
            if(!existingStage){
                throw new Error("Etapa no encontrada.");
            }
            //Actualizamos los atributos enviados.
            Object.assign(existingStage, {
                name: stage.name ?? existingStage.name,
                index: stage.index ?? existingStage.index,
            });
            await this.stageRepository.save(existingStage);
            return true;
        } catch (error) {
            console.log("Error actualizando la etapa:", error);
            throw new Error("Error actualizando la etapa");
        }
    }

    async deleteStage(id: number): Promise<boolean> {
        try {
            const existingStage = await this.stageRepository.findOne({where: {id: id}});
            if(!existingStage){
                throw new Error("Etapa no encontrada.");
            }
            await this.stageRepository.remove(existingStage);
            return true;
        } catch (error) {
            console.log("Error eliminando la etapa:", error);
            throw new Error("Error eliminando la etapa");
        }
    }
}