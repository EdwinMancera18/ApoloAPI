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
exports.PriorityController = void 0;
class PriorityController {
    constructor(app) {
        this.app = app;
    }
    createPriority(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { index, name } = req.body;
            try {
                const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/;
                if (!nameRegex.test(name.trim()))
                    return res.status(400).json({ message: "El nombre no es válido" });
                const priority = { index, name };
                const priorityId = yield this.app.createPriority(priority);
                return res.status(201).json({ message: "Prioridad registrada correctamente", priorityId });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error en el server",
                        details: error.message
                    });
                }
                return res.status(400).json({ error: error.message });
            }
        });
    }
    getPriorityById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const priority = yield this.app.getPriorityById(id);
                if (!priority)
                    return res.status(404).json({ error: "Prioridad no encontrada" });
                return res.status(200).json(priority);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el server" });
            }
        });
    }
    getPriorityByName(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { name } = req.params;
                if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(name.trim())) {
                    return res.status(400).json({ error: "Nombre de prioridad inválido" });
                }
                const priority = yield this.app.getPriorityByName(name);
                if (!priority)
                    return res.status(404).json({ error: "Prioridad no encontrada" });
                return res.status(200).json(priority);
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el server" });
            }
        });
    }
    getAllPriorities(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const priorities = yield this.app.getAllPriorities();
                return res.status(200).json(priorities);
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al obtener las prioridades"
                });
            }
        });
    }
    updatePriority(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "ID inválido" });
                let { index, name } = req.body;
                //Validaciones antes de actualizar
                if (name && !/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/.test(name.trim()))
                    return res
                        .status(400)
                        .json({
                        error: "El nombre no es válido"
                    });
                index = parseInt(index);
                if (isNaN(index) || index < 0)
                    return res.status(400).json({ error: "El índice debe ser un número positivo" });
                const updated = yield this.app.updatePriority(id, {
                    name,
                    index
                });
                if (!updated)
                    return res
                        .status(404)
                        .json({ error: "Prioridad no encontrada o sin cambios" });
                return res.status(200).json({ message: "Prioridad actualizada con éxito" });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res
                        .status(500)
                        .json({
                        error: "Error interno del servidor",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error interno del servidor" });
            }
        });
    }
    deletePriority(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const deleted = yield this.app.deletePriority(id);
                if (!deleted)
                    return res.status(404).json({ error: "Prioridad no encontrada" });
                return res.status(200).json({ message: "Prioridad dada de baja correctamente" });
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al dar de baja la prioridad"
                });
            }
        });
    }
}
exports.PriorityController = PriorityController;
//# sourceMappingURL=PriorityController.js.map