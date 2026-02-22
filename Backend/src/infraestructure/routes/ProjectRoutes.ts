import { Router } from 'express';
import { ProjectController } from '../controller/ProjectController';
import { ProjectApplicationService } from '../../application/ProjectApplicationService';
import { ProjectAdapter } from '../adapter/ProjectAdapter';
import { UserAdapter } from '../adapter/UserAdapter';
import { authenticateToken } from '../web/authMiddleware';

const router = Router();

//Inicialización de las capas 
const projectAdapter = new ProjectAdapter();
const userAdapter = new UserAdapter();
const projectAppService = new ProjectApplicationService(projectAdapter, userAdapter);
const projectController = new ProjectController(projectAppService);

//Definir las rutas con manejo de errores

router.post("/projects", authenticateToken, async (req, res) => {
    try {
        await projectController.createProject(req, res);
    } catch (error) {
        res.status(400).json({message: "Error en la creación del proyecto", error});
    }
});

router.get("/projects", authenticateToken, async (req, res)=>{
    try {
        await projectController.getAllProjects(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener los proyectos", error});
    }
});

router.get("/projects/:id", authenticateToken, async (req, res)=>{
    try {
        await projectController.getProjectById(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener el proyecto", error});
    }
});

router.get("/project-name/:name", authenticateToken, async (req, res)=>{
    try {
        await projectController.getProjectByName(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener el proyecto por nombre", error});
    }
});

router.get("/projects-manager/:managerId", authenticateToken, async (req, res) => {
    try {
        await projectController.getProjectsByManagerId(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener los proyectos por ID del manager", error});
    }
});

router.get("/project-activities/:projectId", authenticateToken, async (req, res) => {
    try {
        await projectController.getActivitiesByProjectId(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las actividades del proyecto", error});
    }
});

router.delete("/projects/:id", authenticateToken, async (req, res) => {
    try {
        await projectController.deleteProject(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error eliminando proyecto", error });
    }
});

router.put("/projects/:id", authenticateToken, async (req, res) => {
    try {
        await projectController.updateProject(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error actualizando proyecto", error });
    }
});

export default router;