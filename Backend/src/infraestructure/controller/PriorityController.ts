import { PriorityApplicationService } from "../../application/PriorityApplicationService";
import { Priority } from "../../domain/Priority";
import { Request, Response } from "express";

export class PriorityController {
    private app: PriorityApplicationService;

    constructor (app: PriorityApplicationService){
        this.app = app;
    }

    async createPriority(req: Request, res: Response): Promise<Response> {
        const {index, name} = req.body;
        try {
            const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
            if (!nameRegex.test(name.trim()))
                return res.status(400).json({ message: "El nombre no es válido" });

            const priority: Omit<Priority, "id"> = { index, name };
            const priorityId = await this.app.createPriority(priority);

            return res.status(201).json({message: "Prioridad registrada correctamente", priorityId});

        } catch (error: any) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error en el server",
                    details: error.message
                });    
            }
            return res.status(400).json({ error: error.message });
        }
    }

    async getPriorityById(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if(isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});

            const priority = await this.app.getPriorityById(id);
            if(!priority) return res.status(404).json({error: "Prioridad no encontrada"})

            return res.status(200).json(priority);
        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error en el server"});
        }
    }

    async getPriorityByName(req: Request, res: Response): Promise<Response> {
        try {
            const {name} = req.params;
            if (!/^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/.test(name.trim())) {
                return res.status(400).json({ error: "Nombre de prioridad inválido" });
            }

            const priority = await this.app.getPriorityByName(name);
            if (!priority) return res.status(404).json({ error: "Prioridad no encontrada" });

            return res.status(200).json(priority);
        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({ error: "Error en el server"});
        }
    }

    async getAllPriorities(req: Request, res: Response): Promise<Response> {
        try {
           const priorities = await this.app.getAllPriorities();
           return res.status(200).json(priorities);
        } catch (error) {
            return res.status(500).json({
                error: "Error al obtener las prioridades"
            });
        }
    }

    async updatePriority(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if(isNaN(id)) return res.status(400).json({error: "ID inválido"});

            let {index, name} = req.body;

            //Validaciones antes de actualizar
            if(name && !/^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/.test(name.trim()))
                return res
                    .status(400)
                    .json({
                        error:
                            "El nombre no es válido"
                    });
            
            index = parseInt(index);
            if(isNaN(index) || index < 0) return res.status(400).json({error: "El índice debe ser un número positivo"});
            

            const updated = await this.app.updatePriority(id, {
                name,
                index
            });

            if(!updated)
                return res
                    .status(404)
                    .json({ error: "Prioridad no encontrada o sin cambios"});

            return res.status(200).json({message: "Prioridad actualizada con éxito"});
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

    async deletePriority(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if(isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});

            const deleted = await this.app.deletePriority(id);
            if(!deleted) return res.status(404).json({error: "Prioridad no encontrada"});

            return res.status(200).json({message: "Prioridad dada de baja correctamente"});
        } catch (error) {
            return res.status(500).json({
            error: "Error al dar de baja la prioridad"});
        }
    }
}
