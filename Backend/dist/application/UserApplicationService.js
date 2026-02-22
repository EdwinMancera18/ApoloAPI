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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserApplicationService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const AuthService_1 = require("./AuthService");
class UserApplicationService {
    constructor(port) {
        this.port = port;
    }
    login(account, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingUser = yield this.port.getUserByEmail(account);
            if (!existingUser) {
                throw new Error("Credenciales inválidas");
            }
            const passwordMatch = yield bcryptjs_1.default.compare(password, existingUser.password);
            if (!passwordMatch) {
                throw new Error("Credenciales inválidas");
            }
            const token = AuthService_1.AuthService.generateToken({
                id: existingUser.id,
                account: existingUser.account
            });
            return token;
        });
    }
    createUser(user) {
        return __awaiter(this, void 0, void 0, function* () {
            //Validación para saber si el usuario existe
            const existingUser = yield this.port.getUserByEmail(user.account);
            if (!existingUser) {
                const hashedPassword = yield bcryptjs_1.default.hash(user.password, 10);
                user.password = hashedPassword;
                return yield this.port.createUser(user);
            }
            throw new Error("El usuario con ese email ya existe");
        });
    }
    getUserById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getUserById(id);
        });
    }
    getUserByEmail(account) {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getUserByEmail(account);
        });
    }
    getAllusers() {
        return __awaiter(this, void 0, void 0, function* () {
            return yield this.port.getAllUsers();
        });
    }
    updateUser(id, user) {
        return __awaiter(this, void 0, void 0, function* () {
            //Validación para saber si el usuario existe
            const existingUser = yield this.port.getUserById(id);
            if (!existingUser) {
                throw new Error("Usuario no encontrado");
            }
            if (user.account) {
                const emailTaken = yield this.port.getUserByEmail(user.account);
                if (emailTaken && emailTaken.id !== id) {
                    throw new Error("El email ya existe");
                }
            }
            if (user.password) {
                user.password = yield bcryptjs_1.default.hash(user.password, 10);
            }
            return yield this.port.updateUser(id, user);
        });
    }
    deleteUser(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingUser = yield this.port.getUserById(id);
            if (!existingUser) {
                throw new Error("Usuario no encontrado");
            }
            return yield this.port.deleteUser(id);
        });
    }
}
exports.UserApplicationService = UserApplicationService;
//# sourceMappingURL=UserApplicationService.js.map