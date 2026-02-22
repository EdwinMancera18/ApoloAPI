import { Router } from 'express';
import { StageController } from '../controller/StageController';
import { StageApplicationService } from '../../application/StageApplicationService';
import { StageAdapter } from '../adapter/StageAdapter';
import { authenticateToken } from '../web/authMiddleware';

const router = Router();

//Inicialización de las capas 
const stageAdapter = new StageAdapter();
const stageAppService = new StageApplicationService(stageAdapter);
const stageController = new StageController(stageAppService);

//Definir las rutas con manejo de errores

router.post("/stages", authenticateToken, async (req, res) => {
    try {
        await stageController.createStage(req, res);
    } catch (error) {
        res.status(400).json({message: "Error en la creación de la etapa", error});
    }
});

router.get("/stages", authenticateToken, async (req, res)=>{
    try {
        await stageController.getAllStages(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener las etapas", error});
    }
});

router.get("/stages/:id", authenticateToken, async (req, res)=>{
    try {
        await stageController.getStageById(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la etapa", error});
    }
});

router.get("/stage-name/:name", authenticateToken, async (req, res)=>{
    try {
        await stageController.getStageByName(req, res);
    } catch (error) {
        res.status(400).json({message: "Error al obtener la etapa por nombre", error});
    }
});

router.delete("/stages/:id", authenticateToken, async (req, res) => {
    try {
        await stageController.deleteStage(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error eliminando etapa", error });
    }
});

router.put("/stages/:id", authenticateToken, async (req, res) => {
    try {
        await stageController.updateStage(req, res);
    } catch (error) {
        res.status(500).json({ message: "Error actualizando etapa", error });
    }
});

export default router;
