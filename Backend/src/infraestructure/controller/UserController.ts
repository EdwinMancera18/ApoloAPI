import { UserApplicationService } from "../../application/UserApplicationService";
import { User } from "../../domain/User";
import { Request, Response } from "express";

export class UserController {
    private readonly app: UserApplicationService;

    constructor (app: UserApplicationService){
        this.app = app;
    }

    async login(req: Request, res: Response): Promise<string | Response>{
        try {
            const {account, password} = req.body;
            if(!account || !password)
                return res.status(400).json({ error: "Email y contraseña son requeridos"});

            // Validación de email
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account))
                return res.status(400).json({ error: "Correo electrónico no válido" });
        
            // Validación de contraseña
            if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password))
                return res.status(400).json({
                error:
                    "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número",
                });

            const token = await this.app.login(account, password);
            return res.status(201).json({ token });
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Credenciales incorrectas o error en el servidor",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Credenciales incorrectas o error en el servidor" });
        }
    }

    async createUser(req: Request, res: Response): Promise<Response> {
        const {name, account, password} = req.body;
        try {
            //validaciones con regex
            const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(?:\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+)?$/;
            if (!nameRegex.test(name.trim()))
                return res.status(400).json({ message: "El nombre no es válido"});
            
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
                return res.status(400).json({error: "Correo electrónico no válido"});

            if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password.trim()))
                return res.status(400).json({
                    error: "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número"
                });
            
            const disabled = 1;
            const user: Omit<User, "id"> = {name, account, password, disabled};
            const userId = await this.app.createUser(user);

            return res.status(201)
            .json({message: "Usuario registrado correctamente", userId})

        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error en el server",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error en el server"});
        }
    }

    async getUserById(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});

            const user = await this.app.getUserById(id);
            if(!user) return res.status(404).json({error: "Usuario no encontrado"})

            return res.status(200).json(user);
        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error en el server"});
        }
    }

    async getUserByEmail(req: Request, res: Response): Promise<Response> {
        try {
            const {account} = req.params
            if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
               return res.status(400).json({error: "Correo electrónico no válido"});
            //validación de email exitosa procedemos a buscar el usuario
            const user = await this.app.getUserByEmail(account);
            if(!user) return res.status(404).json({error: "Usuario no encontrado"})
            return res.status(200).json(user);
        } catch (error) {
            if (error instanceof Error){
                return res.status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error en el server"});
        }
    }

    async getAllUsers(req: Request, res: Response): Promise<Response> {
        try {
           const users = await this.app.getAllusers();
           return res.status(200).json(users);
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al obtener usuarios",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al obtener usuarios" });
        }
    }

    async deleteUser(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "El id debe ser un número o id inválido"});

            const deleted = await this.app.deleteUser(id);
            if(!deleted){
                return res.status(404).json({error: "Usuario no encontrado"})
            }
            return res.status(200).json({message: "Usuario dado de baja correctamente"});
        } catch (error) {
            if (error instanceof Error) {
                return res.status(500).json({
                    error: "Error al dar de baja el usuario",
                    details: error.message
                });
            }
            return res.status(500).json({ error: "Error al dar de baja el usuario" });
        }
    }

    async updateUser(req: Request, res: Response): Promise<Response> {
        try {
            const id = Number.parseInt(req.params.id);
            if(Number.isNaN(id)) return res.status(400).json({error: "ID inválido"});

            let {name, account, password, disabled} = req.body;

            //Validaciones antes de actualizar
            if(name && !/^[a-zA-Z\s]{3,}$/.test(name.trim()))
                return res
                    .status(400)
                    .json({
                        error:
                            "El nombre debe tener al menos 3 caracteres y solo contener letras"
                    });
            
            if(account && !/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(account.trim()))
                return res.status(400).json({error: "Correo electrónico no válido"});
            
            if (password && !/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,25}$/.test(password.trim()))
                return res
                    .status(400)
                    .json({
                        error: 
                            "La contraseña debe tener al menos 6 caracteres y máximo 25, incluyendo al menos una letra y un número"
                    });
            
            disabled = 1;

            const updated = await this.app.updateUser(id, {
                name,
                account,
                password,
                disabled,
            });

            if(!updated)
                return res
                    .status(404)
                    .json({ error: "Usuario no encontrado o sin cambios"});

            return res.status(200).json({message: "Usuario actualizado con éxito"});
        } catch (error) {
            if (error instanceof Error){
                return res
                .status(500)
                .json({
                    error: "Error interno del servidor",
                    details: error.message
                });    
            }
            return res.status(500).json({error: "Error interno del servidor"});
        }
    }
}