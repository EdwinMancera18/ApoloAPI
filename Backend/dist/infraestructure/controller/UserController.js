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
exports.UserController = void 0;
class UserController {
    constructor(app) {
        this.app = app;
    }
    login(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { account, password } = req.body;
                if (!account || !password)
                    return res.status(400).json({ error: "Email y contraseña son requeridos" });
                // Validación de email
                if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account))
                    return res.status(400).json({ error: "Correo electrónico no válido" });
                // Validación de contraseña
                if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password))
                    return res.status(400).json({
                        error: "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número",
                    });
                const token = yield this.app.login(account, password);
                return res.status(201).json({ token });
            }
            catch (error) {
                return res.status(401).json({ error: "Credenciales inválidas" });
            }
        });
    }
    createUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { name, account, password } = req.body;
            try {
                //validaciones con regex
                const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/;
                if (!nameRegex.test(name.trim()))
                    return res.status(400).json({ message: "El nombre no es válido" });
                if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
                    return res.status(400).json({ error: "Correo electrónico no válido" });
                if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password.trim()))
                    return res.status(400).json({
                        error: "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número"
                    });
                const disabled = 1;
                const user = { name, account, password, disabled };
                const userId = yield this.app.createUser(user);
                return res.status(201)
                    .json({ message: "Usuario registrado correctamente", userId });
            }
            catch (error) {
                if (error instanceof Error) {
                    return res.status(500)
                        .json({
                        error: "Error en el server",
                        details: error.message
                    });
                }
                return res.status(500).json({ error: "Error en el server" });
            }
        });
    }
    getUserById(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const user = yield this.app.getUserById(id);
                if (!user)
                    return res.status(404).json({ error: "Usuario no encontrado" });
                return res.status(200).json(user);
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
    getUserByEmail(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const { account } = req.params;
                if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
                    return res.status(400).json({ error: "Correo electrónico no válido" });
                //validación de email exitosa procedemos a buscar el usuario
                const user = yield this.app.getUserByEmail(account);
                if (!user)
                    return res.status(404).json({ error: "Usuario no encontrado" });
                return res.status(200).json(user);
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
    getAllUsers(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield this.app.getAllusers();
                return res.status(200).json(users);
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al obtener los usuarios"
                });
            }
        });
    }
    deleteUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "El id debe ser un número o id inválido" });
                const deleted = yield this.app.deleteUser(id);
                if (!deleted) {
                    return res.status(404).json({ error: "Usuario no encontrado" });
                }
                return res.status(200).json({ message: "Usuario dado de baja correctamente" });
            }
            catch (error) {
                return res.status(500).json({
                    error: "Error al dar de baja"
                });
            }
        });
    }
    updateUser(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const id = parseInt(req.params.id);
                if (isNaN(id))
                    return res.status(400).json({ error: "ID inválido" });
                let { name, account, password, disabled } = req.body;
                //Validaciones antes de actualizar
                if (name && !/^[a-zA-Z\s]{3,}$/.test(name.trim()))
                    return res
                        .status(400)
                        .json({
                        error: "El nombre debe tener al menos 3 caracteres y solo contener letras"
                    });
                if (account && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
                    return res.status(400).json({ error: "Correo electrónico no válido" });
                if (password && !/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password.trim()))
                    return res
                        .status(400)
                        .json({
                        error: "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número"
                    });
                disabled = 1;
                const updated = yield this.app.updateUser(id, {
                    name,
                    account,
                    password,
                    disabled,
                });
                if (!updated)
                    return res
                        .status(404)
                        .json({ error: "Usuario no encontrado o sin cambios" });
                return res.status(200).json({ message: "Usuario actualizado con éxito" });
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
}
exports.UserController = UserController;
//# sourceMappingURL=UserController.js.map