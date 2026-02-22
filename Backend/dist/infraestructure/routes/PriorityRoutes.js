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
const PriorityController_1 = require("../controller/PriorityController");
const PriorityApplicationService_1 = require("../../application/PriorityApplicationService");
const PriorityAdapter_1 = require("../adapter/PriorityAdapter");
const authMiddleware_1 = require("../web/authMiddleware");
const router = (0, express_1.Router)();
//Inicialización de las capas 
const priorityAdapter = new PriorityAdapter_1.PriorityAdapter();
const priorityAppService = new PriorityApplicationService_1.PriorityApplicationService(priorityAdapter);
const priorityController = new PriorityController_1.PriorityController(priorityAppService);
//Definir las rutas con manejo de errores
router.post("/priorities", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.createPriority(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error en la creación de la prioridad", error });
    }
}));
router.get("/priorities", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.getAllPriorities(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener las prioridades", error });
    }
}));
router.get("/priorities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.getPriorityById(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la prioridad", error });
    }
}));
router.get("/priority-name/:name", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.getPriorityByName(req, res);
    }
    catch (error) {
        res.status(400).json({ message: "Error al obtener la prioridad por nombre", error });
    }
}));
router.delete("/priorities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.deletePriority(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error eliminando prioridad", error });
    }
}));
router.put("/priorities/:id", authMiddleware_1.authenticateToken, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield priorityController.updatePriority(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Error actualizando prioridad", error });
    }
}));
exports.default = router;
//# sourceMappingURL=PriorityRoutes.js.map