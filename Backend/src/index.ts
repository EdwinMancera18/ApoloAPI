import "./infraestructure/config/environment-vars"
import app from './infraestructure/web/app';
import { ServerBootstrap } from './infraestructure/boostrap/server.boostrap';
import { connectDB } from "./infraestructure/config/data-base";

const server = new ServerBootstrap(app);

(async () => {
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
})();