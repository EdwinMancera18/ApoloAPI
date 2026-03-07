import { User } from "../domain/User";
import { UserPort } from "../domain/UserPort";
import bcrypt from "bcryptjs";
import { AuthService } from "./AuthService";


export class UserApplicationService {
    private readonly port: UserPort;

    constructor(port: UserPort) {
        this.port = port;
    }

    async login(account: string, password: string): Promise<string> {
        const existingUser = await this.port.getUserByEmail(account);
        if (!existingUser) {
            throw new Error("Credenciales inválidas");
        }
        const passwordMatch = await bcrypt.compare(password, existingUser.password)
        if (!passwordMatch) {
            throw new Error("Credenciales inválidas");
        }

        const token = AuthService.generateToken({
            id: existingUser.id,
            account: existingUser.account
        });
        return token;
    }

    async createUser(user: Omit<User, "id">): Promise<number> {
        //Validación para saber si el usuario existe
        const existingUser = await this.port.getUserByEmail(user.account);
        if (!existingUser) {
            const hashedPassword = await bcrypt.hash(user.password, 10);
            user.password = hashedPassword;
            return await this.port.createUser(user);
        }
        throw new Error("El usuario con ese email ya existe");
    }

    async getUserById(id: number): Promise<User | null> {
        return await this.port.getUserById(id);
    }

    async getUserByEmail(account: string): Promise<User | null> {
        return await this.port.getUserByEmail(account);
    }

    async getAllusers(): Promise<User[]> {
        return await this.port.getAllUsers();
    }

    async updateUser(id: number, user: Partial<User>): Promise<boolean> {
        //Validación para saber si el usuario existe
        const existingUser = await this.port.getUserById(id);
        if (!existingUser) {
            throw new Error("Usuario no encontrado");
        }
        if (user.account) {
            const emailTaken = await this.port.getUserByEmail(user.account);
            if (emailTaken && emailTaken.id !== id) {
                throw new Error("El email ya existe");
            }
        }
        if (user.password) {
            user.password = await bcrypt.hash(user.password, 10);
        }
        return await this.port.updateUser(id, user);
    }

    async deleteUser(id: number): Promise<boolean> {
        const existingUser = await this.port.getUserById(id);
        if (!existingUser) {
            throw new Error("Usuario no encontrado");
        }
        return await this.port.deleteUser(id);
    }
}