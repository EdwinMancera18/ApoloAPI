import { User } from "./User";

export interface UserPort{
    createUser(user: Omit<User, "id">): Promise<number>;
    getUserById(id: number): Promise<User | null>;
    getUserByEmail(account: string): Promise<User | null>;
    updateUser(id: number, user: Partial<User>): Promise<boolean>;
    deleteUser(id: number): Promise<boolean>;
    getAllUsers(): Promise<User[]>;
}

/*el dominio no depende de nada externo, y sólo define la interfaz que las demás capas deben cumplir.
define los puertos o interfaces del dominio, que representan la lógica esperada del mundo exterior (base de datos, API, etc.).
*/