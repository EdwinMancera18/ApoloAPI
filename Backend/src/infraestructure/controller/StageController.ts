import { StageApplicationService } from "../../application/StageApplicationService";
import { Stage } from "../../domain/Stage";
import { Request, Response } from "express";

export class StageController {
    private readonly app: StageApplicationService;

    constructor(app: StageApplicationService) {
        this.app = app;
    }

    async createStage(req: Request, res: Response): Promise<Response> {
        const {index, name} = req.body;
        try {
            const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/;
            if (!nameRegex.test(name.trim()))
                return res.status(400).json({ message: "El nombre no es válido" });

            const stage: Omit<Stage, "id"> = { index, name };
            const stageId = await this.app.createStage(stage);

            return res.status(201).json({ message: "Etapa registrada correctamente", stageId });

        } catch (error: any) {
            if (error instanceof Error) {
                return res.status(500)
                .json({
                    error: "Error en el server",
                    details: error.message
                });
            }
            return res.status(400).json({ error: error.message });
        }
    }

    async getStageById(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if (Number.isNaN(id)) return res.status(400).json({ error: "El id debe ser un número o id inválido" });

            const stage = await this.app.getStageById(id);
            if (!stage) return res.status(404).json({ error: "Etapa no encontrada" });

            return res.status(200).json(stage);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error en el server" });
        }
    }

    async getStageByName(req: Request, res: Response): Promise<Response> {
        try {
            const {name} = req.params;
            if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/.test(name.trim())) {
                return res.status(400).json({ error: "El nombre no es válido" });
            }

            const stage = await this.app.getStageByName(name);
            if (!stage) return res.status(404).json({ error: "Etapa no encontrada" });

            return res.status(200).json(stage);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error en el server" });
        }
    }

    async getAllStages(req: Request, res: Response): Promise<Response> {
        try {
            const stages = await this.app.getAllStages();
            return res.status(200).json(stages);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al obtener las etapas",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al obtener las etapas" });
        }
    }

    async updateStage(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });

            let { index, name } = req.body;

            //Validaciones antes de actualizar
            if(name && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/.test(name.trim()))
                return res
                    .status(400)
                    .json({
                        error:
                            "El nombre no es válido"
                    });
            
            index = Number.parseInt(index);
            if(Number.isNaN(index) || index < 0) return res.status(400).json({error: "El índice debe ser un número positivo"});
            
            const updated = await this.app.updateStage(id, {
                name,
                index
            });

            if(!updated)
                return res
                    .status(404)
                    .json({ error: "Etapa no encontrada o sin cambios"});

            return res.status(200).json({message: "Etapa actualizada con éxito"});
        } catch (error) {
            if (error instanceof Error){
                return res
                .status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error interno del servidor"});
        }
    }

    async deleteStage(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });

            const deleted = await this.app.deleteStage(id);
            if (!deleted) return res.status(404).json({ error: "Etapa no encontrada" });

            return res.status(200).json({ message: "Etapa dada de baja correctamente" });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al dar de baja la etapa",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al dar de baja la etapa" });
        }
    }
}