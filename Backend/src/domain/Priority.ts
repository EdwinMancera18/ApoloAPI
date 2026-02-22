import { Activity } from './Activity';

export interface Priority{
    id: number;
    index: number;
    name: string;
    // Relaciones conceptuales para el dominio
    activities?: Activity[];
}