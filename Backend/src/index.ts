import "./infraestructure/config/environment-vars.js"
import app from './infraestructure/web/app.js';
import { ServerBootstrap } from './infraestructure/boostrap/server.boostrap.js';
import { connectDB } from "./infraestructure/config/data-base.js";

const server = new ServerBootstrap(app);

try {
// Conectar a la base de datos
    await connectDB();
//Incializar el servidor
    const instances = [server.init()];
    await Promise.all(instances);
} catch (error) {
    console.error(error);
    process.exit(1); // Terminar el proceso si no se puede conectar
}