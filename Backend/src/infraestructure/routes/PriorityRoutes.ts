import { Router } from 'express';
import { PriorityController } from '../controller/PriorityController';
import { PriorityApplicationService } from '../../application/PriorityApplicationService';
import { PriorityAdapter } from '../adapter/PriorityAdapter';
import { authenticateToken } from '../web/authMiddleware';

const router = Router();

//Inicialización de las capas 
const priorityAdapter = new PriorityAdapter();
const priorityAppService = new PriorityApplicationService(priorityAdapter);
const priorityController = new PriorityController(priorityAppService);

//Definir las rutas con manejo de errores

router.post("/priorities", authenticateToken, async (req, res) => {
    try {
        await priorityController.createPriority(req, res);
    } catch (error) {
        res.status(400).json({message: "Error en la creación de la prioridad", error});
    }
});

router.get("/priorities", authenticateToken, async (req, res)=>{
    try {
        await priorityController.getAllPriorities(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las prioridades", error});
    }
});

router.get("/priorities/:id", authenticateToken, async (req, res)=>{
    try {
        await priorityController.getPriorityById(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la prioridad", error});
    }
});

router.get("/priority-name/:name", authenticateToken, async (req, res)=>{
    try {
        await priorityController.getPriorityByName(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la prioridad por nombre", error});
    }
});

router.delete("/priorities/:id", authenticateToken, async (req, res) => {
    try {
        await priorityController.deletePriority(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error eliminando prioridad", error });
    }
});

router.put("/priorities/:id", authenticateToken, async (req, res) => {
    try {
        await priorityController.updatePriority(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error actualizando prioridad", error });
    }
});

export default router;