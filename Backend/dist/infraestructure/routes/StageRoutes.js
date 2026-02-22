"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const StageController_1 = require("../controller/StageController");
const StageApplicationService_1 = require("../../application/StageApplicationService");
const StageAdapter_1 = require("../adapter/StageAdapter");
const authMiddleware_1 = require("../web/authMiddleware");
const router = (0, express_1.Router)();
//Inicialización de las capas 
const stageAdapter = new StageAdapter_1.StageAdapter();
const stageAppService = new StageApplicationService_1.StageApplicationService(stageAdapter);
const stageController = new StageController_1.StageController(stageAppService);
//Definir las rutas con manejo de errores
router.post("/stages", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.createStage(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error en la creación de la etapa", error });
    }
}));
router.get("/stages", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.getAllStages(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las etapas", error });
    }
}));
router.get("/stages/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.getStageById(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la etapa", error });
    }
}));
router.get("/stage-name/:name", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.getStageByName(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la etapa por nombre", error });
    }
}));
router.delete("/stages/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.deleteStage(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error eliminando etapa", error });
    }
}));
router.put("/stages/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield stageController.updateStage(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error actualizando etapa", error });
    }
}));
exports.default = router;
//# sourceMappingURL=StageRoutes.js.map