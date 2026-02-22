import { Project } from "./Project";

export interface User{
    id: number;
    name: string;
    account: string;
    password: string;
    disabled: number;
    // Relaciones conceptuales para el dominio
    projectsManaged?: Project[];
}