import { Repository } from "typeorm";
import { User as UserDomain } from "../../domain/User";
import { User as UserEntity } from "../entities/User";
import { UserPort } from "../../domain/UserPort";
import { AppDataSource } from "../config/data-base";

export class UserAdapter implements UserPort {
    private readonly userRepository: Repository<UserEntity>;

    constructor() {
        this.userRepository = AppDataSource.getRepository(UserEntity);
    }

    private toDomain(user: UserEntity): UserDomain {
        return {
            id: user.id,
            name: user.name,
            account: user.account,
            password: user.password,
            disabled: user.disabled
        };
    }

    private toEntity(user: Omit<UserDomain, "id">): UserEntity {
        const userEntity = new UserEntity();
        userEntity.name = user.name;
        userEntity.account = user.account;
        userEntity.password = user.password;
        userEntity.disabled = user.disabled;
        return userEntity;
    }

    async createUser(user: Omit<UserDomain, "id">): Promise<number> {
        try {
            const newUser = this.toEntity(user);
            const savedUser = await this.userRepository.save(newUser);
            return savedUser.id;
        } catch (error) {
            console.log("Error creando el usuario:", error);
            throw new Error("Error creando el usuario");
        }

    }

    async getUserById(id: number): Promise<UserDomain | null> {
        try {
            const user = await this.userRepository.findOne({ where: { id: id } });
            return user ? this.toDomain(user) : null;
        } catch (error) {
            console.log("Error buscando el usuario por el ID:", error);
            throw new Error("Error buscando el usuario por el ID");
        }
    }

    async getUserByEmail(account: string): Promise<UserDomain | null> {
        try {
            const user = await this.userRepository.findOne({ where: { account: account } });
            return user ? this.toDomain(user) : null;
        } catch (error) {
            console.log("Error buscando el usuario por el email:", error);
            throw new Error("Error buscando el usuario por el email");
        }
    }

    async updateUser(id: number, user: Partial<UserDomain>): Promise<boolean> {
        try {
            const existingUser = await this.userRepository.findOne({ where: { id: id } });
            if (!existingUser) {
                throw new Error("Usuario no encontrado.");
            }
            //Actualizamos los atributos enviados.
            Object.assign(existingUser, {
                name: user.name ?? existingUser.name,
                account: user.account ?? existingUser.account,
                password: user.password ?? existingUser.password,
                disabled: 1
            });
            await this.userRepository.save(existingUser);
            return true;
        } catch (error) {
            console.log("Error actualizando el usuario:", error);
            throw new Error("Error actualizando el usuario");
        }
    }

    async deleteUser(id: number): Promise<boolean> {
        try {
            const existingUser = await this.userRepository.findOne({ where: { id: id } });
            if (!existingUser) {
                throw new Error("Usuario no encontrado.");
            }
            Object.assign(existingUser, {
                disabled: 0
            });
            await this.userRepository.save(existingUser);
            return true;
        } catch (error) {
            console.log("Error eliminando el usuario:", error);
            throw new Error("Error eliminando el usuario");
        }
    }

    async getAllUsers(): Promise<UserDomain[]> {
        try {
            const users = await this.userRepository.find();
            return users.map(this.toDomain);
        } catch (error) {
            console.log("Error buscando todos los usuarios:", error);
            throw new Error("Error buscando todos los usuarios");
        }
    }
}