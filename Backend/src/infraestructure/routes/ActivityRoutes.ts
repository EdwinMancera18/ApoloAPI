import { Router } from 'express';
import { ActivityController } from '../controller/ActivityController';
import { ActivityApplicationService } from '../../application/ActivityApplicationService';
import { ActivityAdapter } from '../adapter/ActivityAdapter';
import { ProjectAdapter } from '../adapter/ProjectAdapter';
import { PriorityAdapter } from '../adapter/PriorityAdapter';
import { StageAdapter } from '../adapter/StageAdapter';
import { authenticateToken } from '../web/authMiddleware';

const router = Router();

//Inicialización de las capas
const activityAdapter = new ActivityAdapter();
const projectAdapter = new ProjectAdapter();
const priorityAdapter = new PriorityAdapter();
const stageAdapter = new StageAdapter();
const activityAppService = new ActivityApplicationService(activityAdapter, projectAdapter, priorityAdapter, stageAdapter);
const activityController = new ActivityController(activityAppService);

//Definir las rutas con manejo de errores
router.post("/activities", authenticateToken, async (req, res) => {
    try {
        await activityController.createActivity(req, res);
    } catch (error) {
        res.status(400).json({message: "Error en la creación de la actividad", error});
    }
});

router.get("/activities", authenticateToken, async (req, res) => {
    try {
        await activityController.getAllActivities(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las actividades", error});
    }
});

router.get("/activities/:id", authenticateToken, async (req, res)=>{
    try {
        await activityController.getActivityById(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la actividad", error});
    }
});

router.get("/activity-name/:name", authenticateToken, async (req, res)=>{
    try {
        await activityController.getActivityByName(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la actividad por nombre", error});
    }
});

router.get("/activities-project/:projectId", authenticateToken, async (req, res) => {
    try {
        await activityController.getActivitiesByProjectId(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las actividades del proyecto", error});
    }
});

router.get("/activities-priority/:priorityId", authenticateToken, async (req, res) => {
    try {
        await activityController.getActivitiesByPriorityId(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las actividades por prioridad", error});
    }
});

router.get("/activities-stage/:stageId", authenticateToken, async (req, res) => {
    try {
        await activityController.getActivitiesByStageId(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las actividades por etapa", error});
    }
});

router.delete("/activities/:id", authenticateToken, async (req, res) => {
    try {
        await activityController.deleteActivity(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error eliminando actividad", error });
    }
});

router.put("/activities/:id", authenticateToken, async (req, res) => {
    try {
        await activityController.updateActivity(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error actualizando actividad", error });
    }
});

export default router;