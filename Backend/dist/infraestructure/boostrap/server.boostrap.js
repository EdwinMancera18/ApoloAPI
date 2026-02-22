"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServerBootstrap = void 0;
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("../web/app"));
class ServerBootstrap {
    constructor(app) {
        this.app = app;
    }
    init() {
        return new Promise((resolve, reject) => {
            const server = http_1.default.createServer(app_1.default);
            const PORT = process.env.PORT || 4000;
            server.listen(PORT)
                .on("listening", () => {
                console.log(`Servidor iniciado en el puerto ${PORT}`);
                resolve(true);
            })
                .on("error", (err) => {
                console.error(`Error al iniciar el servidor en el puerto ${err}`);
                reject(false);
            });
        });
    }
}
exports.ServerBootstrap = ServerBootstrap;
//# sourceMappingURL=server.boostrap.js.map