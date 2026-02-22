"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const UserRoutes_1 = __importDefault(require("../routes/UserRoutes"));
const PriorityRoutes_1 = __importDefault(require("../routes/PriorityRoutes"));
const ProjectRoutes_1 = __importDefault(require("../routes/ProjectRoutes"));
const StageRoutes_1 = __importDefault(require("../routes/StageRoutes"));
const ActivityRoutes_1 = __importDefault(require("../routes/ActivityRoutes"));
const cors_1 = __importDefault(require("cors"));
class App {
    constructor() {
        this.app = (0, express_1.default)();
        this.middleware();
        this.routes();
    }
    middleware() {
        this.app.use((0, cors_1.default)());
        this.app.use(express_1.default.json());
    }
    routes() {
        this.app.use("/api", UserRoutes_1.default);
        this.app.use("/api", PriorityRoutes_1.default);
        this.app.use("/api", ProjectRoutes_1.default);
        this.app.use("/api", StageRoutes_1.default);
        this.app.use("/api", ActivityRoutes_1.default);
    }
    getApp() {
        return this.app;
    }
}
exports.default = new App().getApp();
//# sourceMappingURL=app.js.map