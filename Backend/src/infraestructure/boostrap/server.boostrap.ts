import http from 'http';
import express from 'express';
import app from '../web/app';

export class ServerBootstrap {
    //declarar atributos
    private app!: express.Application;
    constructor(app: express.Application) {
        this.app = app;
    }

    init():Promise<boolean>{
        return new Promise((resolve, reject) => {
            const server = http.createServer(app);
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