import { Activity } from './Activity';

export interface Stage{
    id: number;
    index: number;
    name: string;
    // Relaciones conceptuales para el dominio
    activities?: Activity[];
}