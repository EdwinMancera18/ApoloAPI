import { ProjectApplicationService } from "../../application/ProjectApplicationService";
import { Project } from "../../domain/Project";
import { Request, Response } from "express";

export class ProjectController {
    private app: ProjectApplicationService;

    constructor(app: ProjectApplicationService) {
        this.app = app;
    }

    async createProject(req: Request, res: Response): Promise<Response> {
        const { manager_id, name } = req.body;
        try {
            const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
            if (!nameRegex.test(name.trim())) {
                return res.status(400).json({ message: "El nombre no es válido" });
            }

            const project: Omit<Project, "id"> = { manager_id, name };
            const projectId = await this.app.createProject(project);

            return res.status(201).json({ message: "Proyecto registrado correctamente", projectId });

        } catch (error: any) {
            if (error instanceof Error) {
                return res.status(500)
                    .json({
                        error: "Error en el servidor",
                        details: error.message
                    });
            }
            return res.status(400).json({ error: error.message });
        }
    }

    async getProjectById(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "El id debe ser un número o id inválido" });

            const project = await this.app.getProjectById(id);
            if (!project) return res.status(404).json({ error: "Proyecto no encontrado" });

            return res.status(200).json(project);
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

    async getProjectByName(req: Request, res: Response): Promise<Response> {
        try {
            const { name } = req.params;
            if (!/^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/.test(name.trim())) {
                return res.status(400).json({ error: "El nombre no es válido" });
            }

            const project = await this.app.getProjectByName(name);
            if (!project) return res.status(404).json({ error: "Proyecto no encontrado" });

            return res.status(200).json(project);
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

    async getAllProjects(req: Request, res: Response): Promise<Response> {
        try {
            const projects = await this.app.getAllProjects();
            return res.status(200).json(projects);
        } catch (error) {
            return res.status(500).json({
                error: "Error al obtener los proyectos"
            });
        }
    }

    async getProjectsByManagerId(req: Request, res: Response): Promise<Response> {
        try {
            const managerId = parseInt(req.params.managerId);
            if (isNaN(managerId)) return res.status(400).json({ error: "El id del manager debe ser un número o id inválido" });

            const projects = await this.app.getProjectsByManagerId(managerId);
            return res.status(200).json(projects);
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

    async getActivitiesByProjectId(req: Request, res: Response): Promise<Response> {
        try {
            const projectId = parseInt(req.params.projectId);
            if(isNaN(projectId)) return res.status(400).json({error: "El id de proyecto debe ser un número o id inválido"});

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

    async updateProject(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "ID inválido" });

            let {manager_id, name } = req.body;

            //Validaciones antes de actualizar
            const nameRegex = /^[[A-Za-zÁÉÍÓÚáéíóúÑñ\s.,;:!?()-]{0,}$/;
            if (name && !nameRegex.test(name.trim())) 
                return res.status(400).json({ message: "El nombre no es válido" });

            manager_id = parseInt(manager_id);
            if (isNaN(manager_id)) return res.status(400).json({ error: "El ID del manager debe ser un número o id inválido" });

            const updated = await this.app.updateProject(id, {
                name,
                manager_id
            });

            if(!updated)
                return res
                    .status(404)
                    .json({ error: "Proyecto no encontrado o sin cambios" });

            return res.status(200).json({ message: "Proyecto actualizado con éxito" });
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

    async deleteProject(req: Request, res: Response): Promise<Response> {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) return res.status(400).json({ error: "El id debe ser un número o id inválido" });

            const deleted = await this.app.deleteProject(id);
            if (!deleted) return res.status(404).json({ error: "Proyecto no encontrado" });

            return res.status(200).json({ message: "Proyecto eliminado con éxito" });
        } catch (error) {
            return res.status(500).json({
            error: "Error al dar de baja el proyecto"});
        }
    }
}