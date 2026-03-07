import { ActivityApplicationService } from "../../application/ActivityApplicationService";
import { Activity } from "../../domain/Activity";
import { Request, Response } from "express";

export class ActivityController {
    private readonly app: ActivityApplicationService;

    constructor(app: ActivityApplicationService) {
        this.app = app;
    }

    async createActivity(req: Request, res: Response): Promise<Response> {
        try {
            const { projectId, priorityId, stageId, name, description } = req.body;

            const pId = Number.parseInt(projectId);
            if(Number.isNaN(pId)) return res.status(400).json({error: "El id de proyecto debe ser un número o id inválido"});

            const prId = Number.parseInt(priorityId);
            if(Number.isNaN(prId)) return res.status(400).json({error: "El id de prioridad debe ser un número o id inválido"});

            const sId = Number.parseInt(stageId);
            if(Number.isNaN(sId)) return res.status(400).json({error: "El id de etapa debe ser un número o id inválido"});

            const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/;
            if (!nameRegex.test(name.trim()))
                return res.status(400).json({ message: "El nombre no es válido"});

            const descriptionRegex = /^[[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,500}$/;
            if (!descriptionRegex.test(description.trim()))
                return res.status(400).json({ message: "La descripción no es válida"});

            const cancelled = 0; // Por defecto, la actividad no está cancelada
            const activity: Omit<Activity, "id"> = { projectId, priorityId, stageId, name, description, cancelled };
            const activityId = await this.app.createActivity(activity);
            
            return res.status(201).json({ message: "Actividad registrada correctamente", activityId });
        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error en el server",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error en el server"});
        }
    }

    async getActivityById(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});

            const activity = await this.app.getActivityById(id);
            if (!activity) return res.status(404).json({ error: "Actividad no encontrada" });

            return res.status(200).json(activity);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
            }
            return res.status(500).json({ error: "Error en el servidor" });
        }
    }

    async getActivityByName(req: Request, res: Response): Promise<Response> {
        try {
            const { name } = req.params;
            if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/.test(name.trim()))
                return res.status(400).json({ error: "El nombre no es válido" });

            const activity = await this.app.getActivityByName(name);
            if (!activity) return res.status(404).json({ error: "Actividad no encontrada" });

            return res.status(200).json(activity);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
            }
            return res.status(500).json({ error: "Error en el servidor" });
        }
    }

    async updateActivity(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});
            
            let { projectId, priorityId, stageId, name, description, cancelled } = req.body;

            //Validaciones antes de actualizar
            projectId = Number.parseInt(projectId);
            if(Number.isNaN(projectId)) return res.status(400).json({error: "El id de proyecto debe ser un número o id inválido"});

            priorityId = Number.parseInt(priorityId);
            if(Number.isNaN(priorityId)) return res.status(400).json({error: "El id de prioridad debe ser un número o id inválido"});

            stageId = Number.parseInt(stageId);
            if(Number.isNaN(stageId)) return res.status(400).json({error: "El id de etapa debe ser un número o id inválido"});

            const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]*$/;
            const descriptionRegex = /^[[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,500}$/;

            if (name && !nameRegex.test(name.trim()))
                return res.status(400).json({ error: "El nombre no es válido" });

            if (description && !descriptionRegex.test(description.trim()))
                return res.status(400).json({ error: "La descripción no es válida" });

            cancelled = 0;

            const updated = await this.app.updateActivity(id, {
                projectId,
                priorityId,
                stageId,
                name,
                description,
                cancelled,
            });

            if(!updated) return res.status(404).json({ error: "Actividad no encontrada o sin cambios" });

            return res.status(200).json({ message: "Actividad actualizada con éxito" });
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

    async deleteActivity(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});
            
            const deleted = await this.app.deleteActivity(id);
            if(!deleted) return res.status(404).json({ error: "Actividad no encontrada" });

            return res.status(200).json({ message: "Actividad cancelada con éxito" });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al eliminar la actividad",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al eliminar la actividad" });
        }
    }

    async getAllActivities(req: Request, res: Response): Promise<Response> {
        try {
            const activities = await this.app.getAllActivities();
            return res.status(200).json(activities);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al obtener las actividades",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al obtener las actividades" });
        }
    }

    async getActivitiesByProjectId(req: Request, res: Response): Promise<Response> {
        try {
            const projectId = Number.parseInt(req.params.projectId);
            if(Number.isNaN(projectId)) return res.status(400).json({error: "El id de proyecto debe ser un número o id inválido"});

            const activities = await this.app.getActivitiesByProjectId(projectId);
            if (!activities) return res.status(404).json({ error: "Actividades no encontradas por ID de proyecto" });

            return res.status(200).json(activities);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
            }
            return res.status(500).json({ error: "Error en el servidor" });
        }
    }

    async getActivitiesByPriorityId(req: Request, res: Response): Promise<Response> {
        try {
            const priorityId = Number.parseInt(req.params.priorityId);
            if(Number.isNaN(priorityId)) return res.status(400).json({error: "El id de prioridad debe ser un número o id inválido"});

            const activities = await this.app.getActivitiesByPriorityId(priorityId);
            if (!activities) return res.status(404).json({ error: "Actividades no encontradas por ID de prioridad" });

            return res.status(200).json(activities);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
            }
            return res.status(500).json({ error: "Error en el servidor" });
        }
    }

    async getActivitiesByStageId(req: Request, res: Response): Promise<Response> {
        try {
            const stageId = Number.parseInt(req.params.stageId);
            if(Number.isNaN(stageId)) return res.status(400).json({error: "El id de etapa debe ser un número o id inválido"});

            const activities = await this.app.getActivitiesByStageId(stageId);
            if (!activities) return res.status(404).json({ error: "Actividades no encontradas por ID de etapa" });

            return res.status(200).json(activities);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
            }
            return res.status(500).json({ error: "Error en el servidor" });
        }
    }
}