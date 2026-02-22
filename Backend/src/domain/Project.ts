import { User } from './User';
import { Activity } from './Activity';

export interface Project{
    id: number;
    manager_id: number;
    name: string;
    // Relaciones conceptuales para el dominio
    manager?: User;
    activities?: Activity[];
}