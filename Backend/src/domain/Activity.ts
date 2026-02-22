import { Project } from './Project';
import { Priority } from './Priority';
import { Stage } from './Stage';

export interface Activity {
  id: number;
  projectId: number; // Foreign key a Proyecto
  priorityId: number; // Foreign key a Prioridad
  stageId: number; // Foreign key a Etapa
  name: string;
  description: string;
  cancelled: number; // 0: No cancelada, 1: Cancelada

  // Conceptual relationships for the domain
  project?: Project;
  priority?: Priority;
  stage?: Stage;
}